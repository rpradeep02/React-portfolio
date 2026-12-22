import { useCallback, useMemo, useState } from "react";
import { AnimatePresence } from "framer-motion";
import PropTypes from "prop-types";

import { AskContext } from "./context";
import ChatPanel from "./ChatPanel";

const AskProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [first, setFirst] = useState(null);
  const openChat = useCallback((question = null) => {
    setFirst(question);
    setOpen(true);
  }, []);
  const closeChat = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ open, openChat, closeChat }), [open, openChat, closeChat]);

  return (
    <AskContext.Provider value={value}>
      {children}
      {!open && (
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
