import { Suspense, useRef } from "react";
import PropTypes from "prop-types";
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

const Earth = ({ progress }) => {
  const earth = useGLTF("/planet/scene.glb", false);
  const isTouch = useIsTouch();
  const reducedMotion = usePrefersReducedMotion();
  const ref = useRef();
  const size = useRef(reducedMotion ? 1 : 0.25);

  // The planet arrives from far away as the section scrolls in.
  useFrame((_, delta) => {
    const arrival = reducedMotion || !progress ? 1 : 0.25 + 0.75 * progress.get();
    size.current += (arrival - size.current) * Math.min(1, delta * 6);
    ref.current.scale.setScalar(2.5 * size.current);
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

Earth.propTypes = { progress: PropTypes.object };

const EarthCanvas = ({ progress }) => {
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
        <Earth progress={progress} />

        <Preload all />
      </Suspense>
    </Canvas>
  );
};

EarthCanvas.propTypes = { progress: PropTypes.object };

export default EarthCanvas;
