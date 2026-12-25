import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import PropTypes from "prop-types";

import Astronaut from "./Astronaut";

// The page appears first, then the astronaut, then what it says.
const ARRIVES_MS = 1000;
const SPEAKS_MS = 1700;

const GREETED = "ai-greeting-seen";
const wasGreeted = () => {
  try {
    return window.sessionStorage.getItem(GREETED) === "yes";
  } catch {
    // Storage can be blocked. Then it greets again on the next page load.
    return false;
  }
};
const rememberGreeting = () => {
  try {
    window.sessionStorage.setItem(GREETED, "yes");
  } catch {
    // Nothing to do.
  }
};

// Is this part of the screen free, so nothing a visitor needs is covered?
const isFree = ({ left, top, right, bottom }) =>
  left >= 0 &&
  top >= 0 &&
  [...document.querySelectorAll(".hero-links a, .hero-scroll")].every((link) => {
    const r = link.getBoundingClientRect();
    return r.left > right + GAP || r.right < left - GAP || r.top > bottom + GAP || r.bottom < top - GAP;
  });
const GAP = 4;

// offset*, because the entrance animation moves what getBoundingClientRect sees.
const placeOf = (figure) => {
  const left = figure.offsetParent.offsetLeft + figure.offsetLeft;
  const top = figure.offsetParent.offsetTop + figure.offsetTop;
  return { left, top, right: left + figure.offsetWidth, bottom: top + figure.offsetHeight };
};

// Beside the astronaut on a big screen, above it on a phone, or the other way
// round when that spot is taken. The distances are the ones in index.css.
const spotFor = (bubble, figure) => {
  const at = placeOf(figure);
  const spots = {
    beside: { right: at.left - 14, bottom: at.bottom - 16 },
    above: { right: at.right, bottom: at.top - 14 },
  };
  const order = window.innerWidth >= 768 && window.innerHeight > 500 ? ["beside", "above"] : ["above", "beside"];
  return order.find((name) => {
    const { right, bottom } = spots[name];
    return isFree({ right, bottom, left: right - bubble.offsetWidth, top: bottom - bubble.offsetHeight });
  });
};

// The small astronaut in the corner. On the first screen of the home page it
// says what it is for. `hidden` keeps it in the page while the chat is open, so
// the keyboard focus can come back to it.
const Greeter = ({ hidden, onAsk }) => {
  const home = useLocation().pathname === "/";
  const [arrived, setArrived] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [spot, setSpot] = useState("beside");
  const [covering, setCovering] = useState(false);
  const figure = useRef(null);
  const bubble = useRef(null);

  useEffect(() => {
    const arrive = setTimeout(() => setArrived(true), ARRIVES_MS);
    const speak = setTimeout(() => setSpeaking(!wasGreeted()), SPEAKS_MS);
    return () => {
      clearTimeout(arrive);
      clearTimeout(speak);
    };
  }, []);

  const stopSpeaking = () => {
    setSpeaking(false);
    rememberGreeting();
  };
  const ask = () => {
    stopSpeaking();
    onAsk();
  };

  // Never in the way: scrolling ends the greeting, and on a very small screen
  // the astronaut waits until the links have moved away.
  useLayoutEffect(() => {
    if (!arrived) return undefined;
    const update = () => {
      setCovering(home && !isFree(placeOf(figure.current)));
      if (!bubble.current) return;
      const free = home && window.scrollY <= 300 && spotFor(bubble.current, figure.current);
      if (free) setSpot(free);
      else setSpeaking(false);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [arrived, home, speaking]);

  if (!arrived) return null;
  return (
    <div className={`greeter ${hidden || covering ? "invisible" : ""}`}>
      <AnimatePresence>
        {speaking && (
          <motion.div
            ref={bubble}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
            className={`greeter-bubble is-${spot}`}
          >
            <button type='button' onClick={ask} className='focus-ring block text-left rounded-2xl py-3 px-4'>
              <span className='block font-bold pr-7'>Hey, I&apos;m Pradeep&apos;s AI!</span>
              Ask me anything about Pradeep.
            </button>
            <button type='button' onClick={stopSpeaking} aria-label='Close this message' className='focus-ring absolute top-0 right-0 w-11 h-11 rounded-2xl grid place-items-center'>
              <svg aria-hidden='true' width='14' height='14' viewBox='0 0 18 18' fill='none' stroke='currentColor' strokeWidth='2.5' strokeLinecap='round'><path d='M3 3l12 12M15 3L3 15' /></svg>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        ref={figure}
        type='button'
        onClick={ask}
        aria-label='Ask my AI'
        initial={{ opacity: 0, y: 120 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", duration: 0.8, bounce: 0.35 }}
        className='greeter-figure focus-ring'
      >
        <Astronaut />
      </motion.button>
    </div>
  );
};

Greeter.propTypes = { hidden: PropTypes.bool.isRequired, onAsk: PropTypes.func.isRequired };

export default Greeter;
