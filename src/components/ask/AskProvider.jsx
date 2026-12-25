import { useCallback, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import PropTypes from "prop-types";

import { AskContext } from "./context";
import ChatPanel from "./ChatPanel";
import Greeter from "./Greeter";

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
      <Greeter hidden={open} onAsk={openChat} />
      <AnimatePresence>
        {/* Phones only: dims the page behind the chat. Tapping it closes the chat. */}
        {open && (
          <motion.div
            key='shade'
            aria-hidden='true'
            onClick={closeChat}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className='sm:hidden fixed inset-0 z-[39] bg-primary/80'
          />
        )}
        {open && <ChatPanel key='chat' first={first} onClose={closeChat} />}
      </AnimatePresence>
    </AskContext.Provider>
  );
};

AskProvider.propTypes = { children: PropTypes.node.isRequired };

export default AskProvider;
