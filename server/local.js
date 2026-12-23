import { loadEnv } from "vite";
import { createAsk } from "./ask.js";

// Answers /api/ask while developing (`npm run dev`) and in the browser tests,
// with the same code Vercel runs. The key, if any, comes from .env.local.
export const localAsk = () => {
  let ask;
  const use = (server) => {
    server.middlewares.use("/api/ask", async (req, res) => {
      if (req.method !== "POST") {
        res.statusCode = 405;
        return res.end();
      }
      const chunks = [];
      for await (const chunk of req) chunks.push(chunk);
      const response = await ask(
        new Request(`http://${req.headers.host}/api/ask`, { method: "POST", headers: { ...req.headers }, body: Buffer.concat(chunks) }),
      );
      res.statusCode = response.status;
      response.headers.forEach((value, name) => res.setHeader(name, value));
      return res.end(await response.text());
    });
  };
  return {
    name: "local-ask",
    configResolved({ mode, envDir }) {
      const { GROQ_API_KEY } = loadEnv(mode, envDir || process.cwd(), "GROQ_");
      ask = createAsk({ key: () => GROQ_API_KEY });
    },
    configureServer: use,
    configurePreviewServer: use,
  };
};
