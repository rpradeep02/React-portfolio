import { createAsk } from "../server/ask.js";

// Runs on Vercel at /api/ask. The key is an environment variable there, and is
// never sent to the browser.
export const config = { maxDuration: 15 };

export const POST = createAsk({ key: () => process.env.GROQ_API_KEY });
