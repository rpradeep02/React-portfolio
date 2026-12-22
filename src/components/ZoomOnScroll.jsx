import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import PropTypes from "prop-types";

// Phones and lite mode: the computer grows as the first screen scrolls away.
const ZoomOnScroll = ({ children }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.7]);
  const opacity = useTransform(scrollYProgress, [0.55, 1], [1, 0]);
  return (
    <div ref={ref} className='hero-zoom'>
      <motion.div style={still ? undefined : { scale, opacity }}>{children}</motion.div>
    </div>
  );
};

ZoomOnScroll.propTypes = { children: PropTypes.node.isRequired };

export default ZoomOnScroll;
