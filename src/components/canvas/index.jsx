// The 3D scenes, loaded on demand: three.js is only downloaded when a canvas is
// actually shown. Each one is guarded by an error boundary with a static fallback.
import { lazy } from "react";
import PropTypes from "prop-types";

import CanvasGuard from "./CanvasGuard";
import HeroImage from "../HeroImage";
import { earthStill } from "../../assets";
import { useLiteMode } from "../../hooks/useMediaQuery";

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

export const EarthCanvas = ({ progress }) => (
  <CanvasGuard
    fallback={
      <img
        src={earthStill}
        alt='Stylised planet'
        width={640}
        height={619}
        loading='lazy'
        className='canvas-fallback w-full h-full object-contain'
      />
    }
  >
    <Earth progress={progress} />
  </CanvasGuard>
);

EarthCanvas.propTypes = { progress: PropTypes.object };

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
