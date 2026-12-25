import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import PropTypes from "prop-types";

import { askAI, countSmallTalk } from "./askAI";
import { questions } from "./questions";
import { useIsTouch } from "../../hooks/useMediaQuery";

// How many earlier messages go along, so "I mean you" or "where?" makes sense.
const HISTORY = 4;

const LINK = "inline-flex items-center min-h-[44px] font-bold underline underline-offset-4 text-[#cbb6ff]";

// An on-screen keyboard covers the bottom of the page without resizing it. This
// tells the CSS how much of the screen is really free.
const useKeyboardSpace = (panel) => {
  useEffect(() => {
    const view = window.visualViewport;
    if (!view) return undefined;
    const update = () => {
      // Zoomed in with two fingers: that is not a keyboard.
      if (view.scale > 1.01) return;
      const covered = document.documentElement.clientHeight - view.height - view.offsetTop;
      panel.current?.style.setProperty("--chat-space", `${view.height}px`);
      panel.current?.style.setProperty("--chat-bottom", `${Math.max(0, covered)}px`);
    };
    update();
    view.addEventListener("resize", update);
    view.addEventListener("scroll", update);
    return () => {
      view.removeEventListener("resize", update);
      view.removeEventListener("scroll", update);
    };
  }, [panel]);
};

// The server waits a few seconds and tries again when many people ask at once.
const Thinking = () => {
  const [slow, setSlow] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setSlow(true), 5000);
    return () => clearTimeout(timer);
  }, []);
  return <p className='text-secondary'>{slow ? "Still thinking. It's a bit busy, so give me a few more seconds…" : "Thinking…"}</p>;
};

const ChatPanel = ({ first, onClose }) => {
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const isTouch = useIsTouch();
  const panel = useRef(null);
  const log = useRef(null);
  const input = useRef(null);
  const request = useRef(null);

  useKeyboardSpace(panel);

  const askReady = useCallback(
    (q) => setMessages((old) => [...old, { mine: true, text: q.text }, { text: q.answer, link: q.link, href: q.href }]),
    []
  );

  const askTyped = async (text) => {
    const history = messages.slice(-HISTORY).map((m) => ({ from: m.mine ? "visitor" : "assistant", text: m.text.slice(0, 300) }));
    request.current = new AbortController();
    setBusy(true);
    setDraft("");
    setMessages((old) => [...old, { mine: true, text }]);
    try {
      const answer = await askAI(text, history, countSmallTalk(messages), request.current.signal);
      setMessages((old) => [...old, answer]);
      setBusy(false);
    } catch {
      // The chat was closed while waiting: there is nobody to show it to.
    }
  };

  useEffect(() => {
    const opener = document.activeElement;
    // On a phone, focusing the text box would open the keyboard over the chat.
    (isTouch ? panel : input).current.focus({ preventScroll: true });
    return () => {
      request.current?.abort();
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [isTouch]);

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
      ref={panel}
      tabIndex={-1}
      role='dialog'
      aria-label='Ask about Pradeep'
      initial={{ opacity: 0, y: 40, scale: 0.92 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 40, scale: 0.92 }}
      transition={{ type: "spring", duration: 0.45, bounce: 0.15 }}
      style={{ transformOrigin: "bottom right" }}
      className='chat-panel outline-none fixed z-40 flex flex-col overflow-hidden bg-black-100 text-white border border-secondary/30 rounded-3xl'
    >
      <div className='flex items-center justify-between gap-3 pl-6 pr-3 py-3 border-b border-secondary/20'>
        <div>
          <p className='font-bold text-[17px]'>Ask about Pradeep</p>
          <p className='text-secondary text-[13px]'>AI assistant for Pradeep&apos;s work and quick questions</p>
        </div>
        <button type='button' onClick={onClose} aria-label='Close chat' className='focus-ring w-11 h-11 rounded-xl grid place-items-center hover:bg-tertiary'>
          <svg aria-hidden='true' width='18' height='18' viewBox='0 0 18 18' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round'><path d='M3 3l12 12M15 3L3 15' /></svg>
        </button>
      </div>

      <div ref={log} aria-live='polite' className='flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 py-5 flex flex-col gap-4 text-[15px] leading-relaxed'>
        <p>Hi! I&apos;m the AI assistant on this site. I can tell you about Pradeep&apos;s jobs, skills and projects, and help with basic questions too. What would you like to know?</p>
        {messages.map((m, i) =>
          m.mine ? (
            <p key={i} className='self-end max-w-[85%] bg-accent-dark rounded-2xl rounded-br px-4 py-2.5'>{m.text}</p>
          ) : (
            <div key={i}>
              <p className='whitespace-pre-line'>{m.text}</p>
              {m.href &&
                (m.file || m.outside ? (
                  <a href={m.href} {...(m.outside && { target: "_blank", rel: "noreferrer" })} className={`focus-ring ${LINK}`}>{m.link}</a>
                ) : (
                  <Link to={m.href} onClick={onClose} className={`focus-ring ${LINK}`}>{m.link}</Link>
                ))}
            </div>
          )
        )}
        {busy && <Thinking />}
      </div>

      <div className='border-t border-secondary/20 p-4 flex flex-col gap-3'>
        {left.length > 0 && (
          <div className='flex gap-2 overflow-x-auto -mx-4 px-4 py-1 sm:flex-wrap'>
            {left.map((q) => (
              <button key={q.id} type='button' disabled={busy} onClick={() => askReady(q)} className='focus-ring shrink-0 min-h-[40px] px-3.5 rounded-full border border-secondary/40 text-[13px] hover:border-white disabled:opacity-60'>{q.short}</button>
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
        <p className='text-secondary text-[12px] leading-snug'>AI answers can be wrong. Questions you type go to Groq, an AI company, so please don&apos;t share private details. If you ask about the weather, your rough area goes to Open-Meteo.</p>
      </div>
    </motion.div>
  );
};

ChatPanel.propTypes = {
  first: PropTypes.shape({ text: PropTypes.string.isRequired }),
  onClose: PropTypes.func.isRequired,
};

export default ChatPanel;
