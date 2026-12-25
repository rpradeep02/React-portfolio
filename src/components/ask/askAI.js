import { LINKS } from "./questions";

const NO_ANSWER = "I couldn't reach the AI. Please check your connection and try again, pick a ready question, or send Pradeep a message.";

const SMALL_TALK = ["general", "off_topic", "chat"];
const ABOUT_THE_LIMIT = ["too_many", "busy", "used_up", "unavailable"];

// How many questions in a row were not about Pradeep. The server uses it to point
// back to the resume now and then. A ready question or an answer about Pradeep
// starts the count again.
export const countSmallTalk = (messages) => {
  const answers = messages.filter((m) => !m.mine && !ABOUT_THE_LIMIT.includes(m.status));
  const other = answers.findLastIndex((m) => !SMALL_TALK.includes(m.status));
  return answers.length - 1 - other;
};

// Asks the server (api/ask.js). Always gives back something to show.
export const askAI = async (question, history, smallTalk, signal) => {
  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, history, ...(smallTalk && { smallTalk }) }),
      signal,
    });
    const { status, answer, link } = await response.json();
    return { status, text: answer || NO_ANSWER, ...LINKS[answer ? link : "contact"] };
  } catch (error) {
    if (error.name === "AbortError") throw error;
    return { text: NO_ANSWER, ...LINKS.contact };
  }
};
