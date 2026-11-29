import PropTypes from "prop-types";
import { motion, useReducedMotion } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

// A home page section: the anchor for its nav link, and the fade-in on scroll.
const Section = ({ id, children }) => {
  // With reduced motion, start in the final state: no slide-ins, nothing hidden.
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      variants={staggerContainer()}
      initial={reduceMotion ? "show" : "hidden"}
      whileInView='show'
      viewport={{ once: true, amount: 0.1 }}
      className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
    >
      <span className='hash-span' id={id}>
        &nbsp;
      </span>

      {children}
    </motion.section>
  );
};

Section.propTypes = {
  id: PropTypes.string.isRequired,
  children: PropTypes.node.isRequired,
};

export default Section;
