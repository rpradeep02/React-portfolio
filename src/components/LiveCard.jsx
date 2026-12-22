import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import PropTypes from "prop-types";

const SPRING = { stiffness: 160, damping: 18 };

// A card that is visibly alive without being touched: it tips up as it scrolls
// in, then sways slowly. A mouse takes over and tilts it directly.
const LiveCard = ({ index = 0, className = "", children }) => {
  const ref = useRef(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.45"] });
  const tip = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const rise = useTransform(scrollYProgress, [0, 1], [70, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [0, 1]);
  const rotateX = useSpring(0, SPRING);
  const rotateY = useSpring(0, SPRING);

  if (still) return <div className={`h-full ${className}`}>{children}</div>;

  const follow = (event) => {
    if (event.pointerType !== "mouse") return;
    const box = ref.current.getBoundingClientRect();
    rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 16);
    rotateX.set((0.5 - (event.clientY - box.top) / box.height) * 16);
  };
  const release = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <div ref={ref} className='live-card h-full' onPointerMove={follow} onPointerLeave={release}>
      <motion.div className='h-full' style={{ rotateX: tip, y: rise, opacity, transformPerspective: 1100, transformOrigin: "center bottom" }}>
        <div className='sway h-full' style={{ animationDelay: `${index * -2.3}s` }}>
          <motion.div className={`h-full ${className}`} style={{ rotateX, rotateY, transformPerspective: 1100 }}>
            {children}
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

LiveCard.propTypes = {
  index: PropTypes.number,
  className: PropTypes.string,
  children: PropTypes.node.isRequired,
};

export default LiveCard;
