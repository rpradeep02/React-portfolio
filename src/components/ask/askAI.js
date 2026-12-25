import { LINKS } from "./questions";

const NO_ANSWER = "I couldn't reach the AI. Please check your connection and try again, pick a ready question, or send Pradeep a message.";

// Asks the server (api/ask.js). Always gives back something to show.
export const askAI = async (question, history, signal) => {
  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, history }),
      signal,
    });
    const { answer, link } = await response.json();
    return { text: answer || NO_ANSWER, ...LINKS[answer ? link : "contact"] };
  } catch (error) {
    if (error.name === "AbortError") throw error;
    return { text: NO_ANSWER, ...LINKS.contact };
  }
};
