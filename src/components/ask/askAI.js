import { LINKS } from "./questions";

const NO_ANSWER = "I couldn't reach the AI. Please check your connection and try again, or pick a ready question.";

// Asks the server (api/ask.js). Always gives back something to show.
export const askAI = async (question, previous, signal) => {
  try {
    const response = await fetch("/api/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question, previous }),
      signal,
    });
    const { answer, link } = await response.json();
    return { text: answer || NO_ANSWER, ...(answer && LINKS[link]) };
  } catch (error) {
    if (error.name === "AbortError") throw error;
    return { text: NO_ANSWER };
  }
};
