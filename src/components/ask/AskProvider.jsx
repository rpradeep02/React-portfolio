import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import PropTypes from "prop-types";

import { AskContext } from "./context";
import ChatPanel from "./ChatPanel";

// The first screen of the home page has its own "Ask my AI" button. There, a
// floating one would only cover the links on a small phone.
const useFloatingButton = () => {
  const home = useLocation().pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 300);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return !home || scrolled;
};

const AskProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [first, setFirst] = useState(null);
  const floating = useFloatingButton();
  const openChat = useCallback((question = null) => {
    setFirst(question);
    setOpen(true);
  }, []);
  const closeChat = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, openChat, closeChat }), [open, openChat, closeChat]);

  return (
    <AskContext.Provider value={value}>
      {children}
      {!open && floating && (
        <button
          type='button'
          onClick={() => openChat()}
          className='focus-ring fixed z-30 right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] min-h-[48px] px-5 rounded-full bg-accent-dark border border-white/30 text-white font-bold text-[15px] shadow-lg shadow-primary'
        >
          Ask about me
        </button>
      )}
      <AnimatePresence>{open && <ChatPanel first={first} onClose={closeChat} />}</AnimatePresence>
    </AskContext.Provider>
  );
};

AskProvider.propTypes = { children: PropTypes.node.isRequired };

export default AskProvider;
