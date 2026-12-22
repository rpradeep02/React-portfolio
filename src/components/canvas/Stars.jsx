import { useState, useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial, Preload } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

import { useContextLossFallback } from "./contextLoss";
import { usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const Stars = () => {
  const ref = useRef();
  const group = useRef();
  const scroll = useRef(0);
  // 5001 values: three per star (5000 would leave one star with no position).
  const [sphere] = useState(() => random.inSphere(new Float32Array(5001), { radius: 1.2 }));
  const reducedMotion = usePrefersReducedMotion();

  useFrame((state, delta) => {
    if (reducedMotion) return;
    // Drifts on its own, and flies past as the page scrolls.
    ref.current.rotation.x -= delta / 40;
    ref.current.rotation.y -= delta / 60;
    const travel = window.scrollY / 5000;
    scroll.current += (travel - scroll.current) * Math.min(1, delta * 5);
    group.current.rotation.x = scroll.current * 0.9;
    group.current.position.z = Math.sin(scroll.current) * 0.35;
  });

  return (
    <group ref={group} rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled>
        <PointMaterial
          transparent
          color='#cfc4ff'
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
