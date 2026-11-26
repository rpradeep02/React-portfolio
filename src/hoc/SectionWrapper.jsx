import { motion, useReducedMotion } from "framer-motion";

import { styles } from "../styles";
import { staggerContainer } from "../utils/motion";

const StarWrapper = (Component, idName) =>
  function HOC() {
    // With reduced motion, start in the final state: no slide-ins, nothing hidden.
    const reduceMotion = useReducedMotion();

    return (
      <motion.section
        variants={staggerContainer()}
        initial={reduceMotion ? 'show' : 'hidden'}
        whileInView='show'
        viewport={{ once: true, amount: 0.1 }}
        className={`${styles.padding} max-w-7xl mx-auto relative z-0`}
      >
        <span className='hash-span' id={idName}>
          &nbsp;
        </span>

        <Component />
      </motion.section>
    );
  };

export default StarWrapper;
