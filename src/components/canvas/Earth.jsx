import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";
import { useContextLossFallback } from "./contextLoss";
import {
  useCompactLayout,
  useIsTouch,
  usePrefersReducedMotion,
} from "../../hooks/useMediaQuery";

// Camera distance from the planet, and its position at equator height. The
// OrbitControls polar-angle lock puts the desktop camera there, so touch
// devices (no OrbitControls) start at the same spot.
const CAMERA_POSITION = [-4, 3, 6];
const TOUCH_CAMERA_POSITION = [-4.33, 0, 6.5];
// Radians per second; matches the OrbitControls autoRotate default.
const SPIN_SPEED = 0.2;

const Earth = () => {
  const earth = useGLTF("/planet/scene.glb", false);
  const isTouch = useIsTouch();
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef();

  useFrame((_, delta) => {
    if (isTouch && !reducedMotion) ref.current.rotation.y += delta * SPIN_SPEED;
  });

  return (
    <primitive
      ref={ref}
      object={earth.scene}
      scale={2.5}
      position-y={0}
    />
  );
};

const EarthCanvas = () => {
  const isTouch = useIsTouch();
  const compact = useCompactLayout();
  const reducedMotion = usePrefersReducedMotion();
  const onCreated = useContextLossFallback();

  return (
    <Canvas
      className='canvas-pan-y'
      shadows
      dpr={[1, compact ? 1.5 : 2]}
      camera={{
        fov: 45,
        near: 0.1,
        far: 200,
        position: isTouch ? TOUCH_CAMERA_POSITION : CAMERA_POSITION,
      }}
      onCreated={onCreated}
    >
      <Suspense fallback={<CanvasLoader />}>
        {/* No OrbitControls on touch: finger drags must scroll the page. */}
        {!isTouch && (
          <OrbitControls
            autoRotate={!reducedMotion}
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        )}
        <Earth />

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

export default EarthCanvas;
