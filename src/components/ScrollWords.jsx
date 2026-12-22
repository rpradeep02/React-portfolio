import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import PropTypes from "prop-types";

const Word = ({ progress, range, children }) => {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
};

Word.propTypes = {
  progress: PropTypes.object.isRequired,
  range: PropTypes.arrayOf(PropTypes.number).isRequired,
  children: PropTypes.string.isRequired,
};

// Text that lights up word by word as it scrolls through the window.
const ScrollWords = ({ text, className }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.5"] });
  const words = text.split(" ");
  if (still) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]}>
          {word}
        </Word>
      ))}
    </p>
  );
};

ScrollWords.propTypes = { text: PropTypes.string.isRequired, className: PropTypes.string };

export default ScrollWords;
