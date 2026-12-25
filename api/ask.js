import { createAsk } from "../server/ask.js";

// Runs on Vercel at /api/ask. The key is an environment variable there, and is
// never sent to the browser.
export const config = { maxDuration: 60 };

// Test copies only, never the live site: `npm run test:ai` can check the smaller
// model by itself, which normally answers only when the first one is busy.
const isTestCopy = process.env.VERCEL_ENV === "preview";
const spareOnly = (request) => isTestCopy && request.headers.get("x-test-model") === "spare";

export const POST = createAsk({ key: () => process.env.GROQ_API_KEY, spareOnly });
