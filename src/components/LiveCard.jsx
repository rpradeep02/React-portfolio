import { useRef } from "react";
import { motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import PropTypes from "prop-types";

const SPRING = { stiffness: 160, damping: 18 };
const SWAY_MS = 7000;

// A card that is visibly alive without being touched: it tips up as it scrolls
// in, then sways slowly. A mouse takes over and tilts it directly.
//
// All the tilts are added up into ONE 3D transform. With one inside another,
// Chrome lets a card far down the page catch every click on the first screen.
const LiveCard = ({ index = 0, className = "", children }) => {
  const ref = useRef(null);
  const hovered = useRef(false);
  const still = useReducedMotion();
  const inView = useInView(ref);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.45"] });
  const tip = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.45], [0, 1]);
  const mouseX = useSpring(0, SPRING);
  const mouseY = useSpring(0, SPRING);

  // Goes from 1 to -1 and back. A mouse pauses it.
  const time = useMotionValue(index * 2300);
  const sway = useTransform(time, (ms) => Math.cos((ms / SWAY_MS) * 2 * Math.PI));
  useAnimationFrame((_, delta) => {
    if (inView && !still && !hovered.current) time.set(time.get() + delta);
  });

  const rotateX = useTransform([tip, sway, mouseX], ([t, s, m]) => t + s * 2.5 + m);
  const rotateY = useTransform([sway, mouseY], ([s, m]) => s * -5 + m);
  const y = useTransform([scrollYProgress, sway], ([p, s]) => 70 * (1 - p) - 4 * (1 - s));

  if (still) return <div className={`h-full ${className}`}>{children}</div>;

  const follow = (event) => {
    if (event.pointerType !== "mouse") return;
    hovered.current = true;
    const box = ref.current.getBoundingClientRect();
    mouseY.set(((event.clientX - box.left) / box.width - 0.5) * 16);
    mouseX.set((0.5 - (event.clientY - box.top) / box.height) * 16);
  };
  const release = () => {
    hovered.current = false;
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div ref={ref} className='live-card h-full' onPointerMove={follow} onPointerLeave={release}>
      <motion.div
        className={`h-full ${className}`}
        style={{ rotateX, rotateY, y, opacity, transformPerspective: 1100, pointerEvents: inView ? "auto" : "none" }}
      >
        {children}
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
