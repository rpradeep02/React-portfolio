import { Suspense, useEffect, useState, useRef } from "react";
import PropTypes from "prop-types";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";
import ScrollCamera from "./ScrollCamera";
import { useContextLossFallback } from "./contextLoss";
import { useCompactLayout, useIsTouch } from "../../hooks/useMediaQuery";

// Not rendered in lite mode, which shows a static image instead (see Hero).
const Computers = () => {
  const computer = useGLTF("/desktop_pc/scene.glb", false);
  // Wide screens: the canvas covers the hero, so the computer sits low in it.
  // Phones and tablets: the canvas is its own box, so the computer is centred.
  const compact = useCompactLayout();

  return (
    <mesh>
      <hemisphereLight intensity={0.15} groundColor='black' />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />
      <primitive
        object={computer.scene}
        scale={0.75}
        position={compact ? [0, -1.4, -1.5] : [0, -3.25, -1.5]}
        rotation={[-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

const ComputersCanvas = ({ progress }) => {
  // Stop drawing once the computer is out of sight.
  const [visible, setVisible] = useState(true);
  useEffect(() => progress?.on("change", (v) => setVisible(v < 0.995)), [progress]);
  const [controlsEnabled, setControlsEnabled] = useState(true);
  const orbitControlsRef = useRef();
  const isTouch = useIsTouch();
  const onCreated = useContextLossFallback();

  const handleContextMenu = (event) => {
    event.preventDefault(); // Prevent the default context menu behavior
  };

  // Disable orbit controls on right-click
  const handleMouseDown = (event) => {
    if (event.button === 2) {
      setControlsEnabled(false);
    }
  };

  // Enable orbit controls again on mouse up
  const handleMouseUp = (event) => {
    if (event.button === 2) {
      setControlsEnabled(true);
    }
  };

  return (
    <Canvas
      className='canvas-pan-y'
      shadows
      frameloop={visible ? 'always' : 'never'}
      dpr={[1, 2]}
      camera={{ position: [20, 3, 5], fov: 25 }}
      onCreated={onCreated}
      onContextMenu={handleContextMenu} // Attach the event handler
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      <Suspense fallback={<CanvasLoader />}>
        {/* Attach orbit controls with ref */}
        {!isTouch && (
          <OrbitControls
            ref={orbitControlsRef}
            enabled={controlsEnabled}
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
        )}
        <Computers />
        {progress && <ScrollCamera progress={progress} controls={orbitControlsRef} />}
      </Suspense>

      <Preload all />
    </Canvas>
  );
};

ComputersCanvas.propTypes = { progress: PropTypes.object };

export default ComputersCanvas;
