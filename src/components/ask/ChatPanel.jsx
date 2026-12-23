import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PropTypes from "prop-types";

import { askAI } from "./askAI";
import { questions } from "./questions";

const LINK = "inline-flex items-center min-h-[44px] font-bold underline underline-offset-4 text-[#cbb6ff]";

const ChatPanel = ({ first, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const log = useRef(null);
  const input = useRef(null);
  const request = useRef(null);

  const askReady = useCallback(
    (q) => setMessages((old) => [...old, { mine: true, text: q.text }, { text: q.answer, link: q.link, href: q.href }]),
    []
  );

  const askTyped = async (text) => {
    const previous = messages.filter((m) => m.mine).pop()?.text;
    request.current = new AbortController();
    setBusy(true);
    setDraft("");
    setMessages((old) => [...old, { mine: true, text }]);
    try {
      const answer = await askAI(text, previous, request.current.signal);
      setMessages((old) => [...old, answer]);
      setBusy(false);
    } catch {
      // The chat was closed while waiting: there is nobody to show it to.
    }
  };

  useEffect(() => {
    const opener = document.activeElement;
    input.current.focus({ preventScroll: true });
    return () => {
      request.current?.abort();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, []);

  // On the document: Safari does not focus a tapped button, so the key press may
  // not come from inside the chat.
  useEffect(() => {
    const handleKeyDown = (event) => event.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    if (!first) return;
    // Starts clean if React mounts the panel twice (development only).
    setMessages([]);
    askReady(first);
  }, [first, askReady]);

  useEffect(() => {
    log.current.scrollTo({ top: log.current.scrollHeight, behavior: "instant" });
  }, [messages, busy]);

  const asked = new Set(messages.map((m) => m.text));
  const left = questions.filter((q) => !asked.has(q.text));

  return (
    <motion.div
      role='dialog'
      aria-label='Ask about Pradeep'
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.92 }}
      transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
      style={{ transformOrigin: "bottom right" }}
      className='chat-panel fixed z-40 flex flex-col overflow-hidden bg-black-100 text-white border border-secondary/30 rounded-3xl'
    >
      <div className='flex items-center justify-between gap-3 pl-6 pr-3 py-3 border-b border-secondary/20'>
        <div>
          <p className='font-bold text-[17px]'>Ask about Pradeep</p>
          <p className='text-secondary text-[13px]'>AI assistant, answers about Pradeep&apos;s work</p>
        </div>
        <button type='button' onClick={onClose} aria-label='Close chat' className='focus-ring w-11 h-11 rounded-xl grid place-items-center hover:bg-tertiary'>
          <svg aria-hidden='true' width='18' height='18' viewBox='0 0 18 18' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round'><path d='M3 3l12 12M15 3L3 15' /></svg>
        </button>
      </div>

      <div ref={log} aria-live='polite' className='flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-5 flex flex-col gap-4 text-[15px] leading-relaxed'>
        <p>Hello. Ask me about Pradeep&apos;s jobs, skills or projects.</p>
        {messages.map((m, i) =>
          m.mine ? (
            <p key={i} className='self-end max-w-[85%] bg-accent-dark rounded-2xl rounded-br px-4 py-2.5'>{m.text}</p>
          ) : (
            <div key={i}>
              <p>{m.text}</p>
              {m.href &&
                (m.file ? (
                  <a href={m.href} className={`focus-ring ${LINK}`}>{m.link}</a>
                ) : (
                  <Link to={m.href} onClick={onClose} className={`focus-ring ${LINK}`}>{m.link}</Link>
                ))}
            </div>
          )
        )}
        {busy && <p className='text-secondary'>Thinking…</p>}
      </div>

      <div className='border-t border-secondary/20 p-4 flex flex-col gap-3'>
        {left.length > 0 && (
          <div className='flex flex-wrap gap-2'>
            {left.map((q) => (
              <button key={q.id} type='button' disabled={busy} onClick={() => askReady(q)} className='focus-ring min-h-[40px] px-3.5 rounded-full border border-secondary/40 text-[13px] hover:border-white disabled:opacity-60'>{q.short}</button>
            ))}
          </div>
        )}
        <form
          className='flex gap-2'
          onSubmit={(event) => {
            event.preventDefault();
            const text = draft.trim();
            if (text && !busy) askTyped(text);
          }}
        >
          <input ref={input} value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={300} aria-label='Your question' placeholder='Type your question' className='focus-ring flex-1 min-w-0 min-h-[46px] bg-tertiary border border-secondary/40 rounded-xl px-4 text-[16px] placeholder:text-secondary' />
          <button type='submit' className='focus-ring min-h-[46px] px-5 rounded-xl bg-accent-dark font-bold'>Ask</button>
        </form>
        <p className='text-secondary text-[12px] leading-snug'>AI answers can be wrong. Questions you type go to Groq, an AI company, so please don&apos;t share private details.</p>
      </div>
    </motion.div>
  );
};

ChatPanel.propTypes = {
  first: PropTypes.shape({ text: PropTypes.string.isRequired }),
  onClose: PropTypes.func.isRequired,
};

export default ChatPanel;
