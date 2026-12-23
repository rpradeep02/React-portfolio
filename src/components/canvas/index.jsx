// The 3D scenes, loaded on demand: three.js is only downloaded when a canvas is
// actually shown. Each one is guarded by an error boundary with a static fallback.
import { lazy, useCallback, useState } from "react";
import { motion, useTransform } from "framer-motion";
import PropTypes from "prop-types";

import CanvasGuard from "./CanvasGuard";
import HeroImage from "../HeroImage";
import { earthStill } from "../../assets";
import { useLiteMode, usePrefersReducedMotion } from "../../hooks/useMediaQuery";

const Computers = lazy(() => import("./Computers"));
const Earth = lazy(() => import("./Earth"));
const Stars = lazy(() => import("./Stars"));

const CssStars = () => (
  <div className='css-stars absolute inset-0 z-[-1]' aria-hidden='true' />
);

export const ComputersCanvas = ({ progress }) => (
  <CanvasGuard
    fallback={
      <div className='canvas-fallback h-full w-full flex items-center justify-center'>
        <HeroImage className='w-full max-w-3xl max-h-full object-contain' />
      </div>
    }
  >
    <Computers progress={progress} />
  </CanvasGuard>
);

ComputersCanvas.propTypes = { progress: PropTypes.object };

// A picture of the Earth shows at once. The 3D one takes its place only after it
// has really been drawn, so a phone that cannot draw it never shows a gap.
export const EarthCanvas = ({ progress }) => {
  const [drawn, setDrawn] = useState(false);
  const showCanvas = useCallback(() => setDrawn(true), []);
  const showPicture = useCallback(() => setDrawn(false), []);
  const reducedMotion = usePrefersReducedMotion();
  // Grows on the way in, like the 3D one (see Earth.jsx).
  const scale = useTransform(progress, [0, 1], [0.25, 1]);

  return (
    <div className='relative w-full h-full'>
      <div className={`absolute inset-0 transition-opacity duration-500 ${drawn ? "opacity-0" : ""}`}>
        <motion.img
          src={earthStill}
          alt='Stylised planet'
          width={640}
          height={619}
          style={{ scale: reducedMotion ? 1 : scale }}
          className='earth-still absolute inset-0 m-auto w-auto h-[70%] object-contain'
        />
      </div>
      <div className={`absolute inset-0 transition-opacity duration-500 ${drawn ? "" : "opacity-0"}`}>
        <CanvasGuard onFail={showPicture}>
          <Earth progress={progress} onDrawn={showCanvas} />
        </CanvasGuard>
      </div>
    </div>
  );
};

EarthCanvas.propTypes = { progress: PropTypes.object.isRequired };

// Lite mode: a CSS background instead of a canvas that redraws every frame.
export const StarsCanvas = () => {
  const lite = useLiteMode();
  if (lite) return <CssStars />;

  return (
    <CanvasGuard fallback={<CssStars />}>
      <Stars />
    </CanvasGuard>
  );
};
