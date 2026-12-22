import { motion, useScroll, useTransform } from "framer-motion";

import { StarsCanvas } from "./canvas";

// Behind the whole page: the star field, and light that changes colour on the way down.
const Backdrop = () => {
  const { scrollYProgress: p } = useScroll();
  const violet = useTransform(p, [0.2, 0.3, 0.45, 0.6], [0, 1, 1, 0]);
  const blue = useTransform(p, [0.45, 0.6, 0.75, 0.88], [0, 1, 1, 0]);
  const rose = useTransform(p, [0.75, 0.92], [0, 1]);

  return (
    <div className='fixed inset-0 z-[-1] pointer-events-none' aria-hidden='true'>
      <motion.div style={{ opacity: violet }} className='glow glow-violet' />
      <motion.div style={{ opacity: blue }} className='glow glow-blue' />
      <motion.div style={{ opacity: rose }} className='glow glow-rose' />
      <StarsCanvas />
    </div>
  );
};

export default Backdrop;
