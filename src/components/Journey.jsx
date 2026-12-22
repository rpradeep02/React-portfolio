import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PropTypes from "prop-types";

import { ComputersCanvas } from "./canvas";
import { results } from "../constants/results";

const Beat = ({ progress, from, to, big, text }) => {
  const opacity = useTransform(progress, [from, from + 0.04, to - 0.04, to], [0, 1, 1, 0]);
  const y = useTransform(progress, [from, from + 0.04, to - 0.04, to], [60, 0, 0, -60]);
  const scale = useTransform(progress, [from, to], [0.94, 1.06]);
  return (
    <motion.div style={{ opacity, y, scale }} className='absolute inset-0 flex flex-col items-center justify-center text-center px-6'>
      <p className='text-white font-black leading-none text-[clamp(56px,10vw,150px)]'>{big}</p>
      <p className='mt-5 text-white-100 text-[clamp(18px,2vw,28px)] max-w-2xl text-balance'>{text}</p>
    </motion.div>
  );
};

Beat.propTypes = {
  progress: PropTypes.object.isRequired,
  from: PropTypes.number.isRequired,
  to: PropTypes.number.isRequired,
  big: PropTypes.string.isRequired,
  text: PropTypes.string.isRequired,
};

// The first screen, pinned while the visitor scrolls: the camera flies into the
// computer's screen, the results play on it, then it opens onto the stars.
const Journey = ({ intro, hint }) => {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // On shorter windows the computer starts lower, clear of the text.
  const drop = Math.max(0, 390 - 0.45 * window.innerHeight);
  const canvasY = useTransform(p, [0, 0.25], [drop, 0]);

  const introOpacity = useTransform(p, [0, 0.1], [1, 0]);
  const introY = useTransform(p, [0, 0.1], [0, -90]);
  const introVisible = useTransform(p, (v) => (v > 0.1 ? "hidden" : "visible"));
  const waves = useTransform(p, [0, 0.35], [1, 0]);
  const wavesScale = useTransform(p, [0, 0.35], [1, 1.5]);
  const veil = useTransform(p, [0.42, 0.54], [0, 0.78]);
  const canvas = useTransform(p, [0.88, 0.99], [1, 0]);

  return (
    <section ref={ref} className='relative h-[360vh]'>
      <div className='sticky top-0 h-[100svh] overflow-hidden'>
        <motion.div style={{ opacity: waves, scale: wavesScale }} className='absolute inset-0 bg-hero-pattern bg-cover bg-center' />
        <motion.div style={{ opacity: canvas }} className='absolute inset-0'>
          <motion.div style={{ y: canvasY }} className='journey-canvas absolute inset-0'>
            <ComputersCanvas progress={p} />
          </motion.div>
          <motion.div style={{ opacity: veil }} className='absolute inset-0 bg-primary pointer-events-none' />
        </motion.div>
        <motion.div style={{ opacity: introOpacity, y: introY, visibility: introVisible }} className='absolute inset-0 pointer-events-none'>
          {intro}
          {hint}
        </motion.div>
        <div className='absolute inset-0 pointer-events-none'>
          {results.map((result, index) => (
            <Beat key={result.big} progress={p} from={0.52 + index * 0.14} to={0.67 + index * 0.14} {...result} />
          ))}
        </div>
      </div>
    </section>
  );
};

Journey.propTypes = {
  intro: PropTypes.node.isRequired,
  hint: PropTypes.node.isRequired,
};

export default Journey;
