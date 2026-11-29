import PropTypes from "prop-types";

import { heroComputer, heroComputer640, heroComputer960 } from "../assets";

// A static render of the 3D computer, for lite mode and as the canvas fallback.
// The preload in index.html must use the same srcset and sizes.
const HeroImage = ({ className }) => (
  <img
    src={heroComputer}
    srcSet={`${heroComputer640} 640w, ${heroComputer960} 960w, ${heroComputer} 1200w`}
    sizes='(max-height: 500px) and (min-width: 640px) 40vw, (min-width: 800px) 672px, calc(100vw - 48px)'
    alt='Desktop computer with a code editor on screen'
    width={1200}
    height={457}
    // Lowercase on purpose: React 18 passes it straight to the browser.
    {...{ fetchpriority: "high" }}
    className={className}
  />
);

HeroImage.propTypes = {
  className: PropTypes.string.isRequired,
};

export default HeroImage;
