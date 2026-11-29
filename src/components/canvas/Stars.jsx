import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

import { useContextLossFallback } from "./contextLoss";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const Stars = () => {
  const ref = useRef();
  // 5001 values: three per star (5000 would leave one star with no position).
  const [sphere] = useState(() => random.inSphere(new Float32Array(5001), { radius: 1.2 }));
  const reducedMotion = usePrefersReducedMotion();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color='#f272c8'
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const onCreated = useContextLossFallback();

  return (
    <div className='w-full h-auto absolute inset-0 z-[-1]'>
      <Canvas className='canvas-pan-y' camera={{ position: [0, 0, 1] }} onCreated={onCreated}>
        <Suspense fallback={null}>
          <Stars />
        </Suspense>

        <Preload all />
      </Canvas>
    </div>
  );
};

export default StarsCanvas;
