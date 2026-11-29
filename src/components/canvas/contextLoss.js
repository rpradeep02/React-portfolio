import { createContext, useCallback, useContext } from "react";

// Provided by CanvasGuard: call it to swap the canvas for its fallback.
export const CanvasFailureContext = createContext(() => {});

// Returns an `onCreated` handler for <Canvas>. A phone can take the 3D context
// away at any time; without this the canvas would stay blank.
export const useContextLossFallback = () => {
  const fail = useContext(CanvasFailureContext);

  return useCallback(
    ({ gl }) => {
      gl.domElement.addEventListener(
        "webglcontextlost",
        () => {
          // The event also fires after a normal removal, once the canvas is gone.
          if (gl.domElement.isConnected) fail();
        },
        { once: true }
      );
    },
    [fail]
  );
};
