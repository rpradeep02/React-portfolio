import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import PropTypes from "prop-types";
import { Box3, MathUtils, PropertyBinding, Vector3 } from "three";

const SCREEN = PropertyBinding.sanitizeNodeName("MY SCREEN_MY SCREEN_0");
// Where OrbitControls rests the camera, for a page opened part way down.
const REST = new Vector3(20.2, 0, 5.05);
const ORIGIN = new Vector3();

// The centre of the monitor's screen, the way it faces, and its size.
const findScreen = (scene) => {
  const mesh = scene.getObjectByName(SCREEN);
  if (!mesh) return null;
  mesh.updateWorldMatrix(true, false);
  const box = new Box3().setFromObject(mesh, true);
  const center = box.getCenter(new Vector3());
  const size = box.getSize(new Vector3());
  const normals = mesh.geometry.attributes.normal;
  const facing = new Vector3();
  const one = new Vector3();
  for (let i = 0; i < normals.count; i += 1) facing.add(one.fromBufferAttribute(normals, i));
  facing.transformDirection(mesh.matrixWorld);
  if (facing.dot(REST) < 0) facing.negate();
  return { center, facing, height: size.y, width: Math.hypot(size.x, size.z) };
};

// Moves the camera from the visitor's own angle to the monitor as they scroll.
const ScrollCamera = ({ progress, controls }) => {
  const { scene, camera, size } = useThree();
  const start = useRef(REST.clone());
  const screen = useRef(null);
  const smooth = useRef(null);
  const end = useRef(new Vector3());
  const look = useRef(new Vector3());

  useFrame((_, delta) => {
    screen.current ??= findScreen(scene);
    if (!screen.current) return;

    const target = progress.get();
    smooth.current ??= target;
    smooth.current = MathUtils.damp(smooth.current, target, 7, Math.min(delta, 0.1));
    const atRest = smooth.current < 0.004;
    if (controls.current) controls.current.enabled = atRest;
    if (atRest) {
      start.current.copy(camera.position);
      return;
    }

    const { center, facing, height, width } = screen.current;
    const slope = Math.tan(MathUtils.degToRad(camera.fov / 2));
    // Close enough for the screen to cover the whole window.
    const distance =
      Math.min(height / 2 / slope, width / 2 / (slope * (size.width / size.height))) * 0.86;
    end.current.copy(center).addScaledVector(facing, distance);

    const t = MathUtils.smootherstep(smooth.current, 0.02, 0.55);
    camera.position.lerpVectors(start.current, end.current, t);
    look.current.lerpVectors(ORIGIN, center, MathUtils.smoothstep(smooth.current, 0, 0.4));
    camera.lookAt(look.current);
  });

  return null;
};

ScrollCamera.propTypes = {
  progress: PropTypes.shape({ get: PropTypes.func.isRequired }).isRequired,
  controls: PropTypes.shape({ current: PropTypes.object }).isRequired,
};

export default ScrollCamera;
