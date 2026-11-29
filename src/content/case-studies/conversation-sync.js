// Case study shown at /work/conversation-sync.
//
// Replace every [WRITE ME]. Text fields accept Markdown; use backtick strings
// for several paragraphs. Set `draft: false` to publish.
//
// Before publishing, remove anything confidential: no code, internal URLs or
// service names, customer names or private metrics.

export default {
  draft: true,
  order: 1,
  title: "Conversation Intelligence sync",
  // One sentence, shown on the home page card.
  summary: "[WRITE ME] One sentence on what this work solved.",

  // 1. Two sentences, from the user's side.
  problem: "[WRITE ME] Describe the problem in two sentences, from the user's side.",

  // 2. A diagram you draw yourself. Save it as
  // public/diagrams/conversation-sync.svg, then set `src` to
  // "/diagrams/conversation-sync.svg" and describe it in `alt`.
  diagram: {
    src: "",
    alt: "",
    // The drawing's size in pixels, so the page does not jump while it loads.
    width: 1200,
    height: 675,
    caption: "[WRITE ME] One sentence explaining how the data flows.",
  },

  // 3. Three decisions and what each one cost.
  decisions: [
    {
      title: "[WRITE ME] Decision 1",
      choice: "[WRITE ME] What you chose, and why.",
      tradeOff: "[WRITE ME] What you gave up, or the alternative you rejected.",
    },
    {
      title: "[WRITE ME] Decision 2",
      choice: "[WRITE ME] What you chose, and why.",
      tradeOff: "[WRITE ME] What you gave up, or the alternative you rejected.",
    },
    {
      title: "[WRITE ME] Decision 3",
      choice: "[WRITE ME] What you chose, and why.",
      tradeOff: "[WRITE ME] What you gave up, or the alternative you rejected.",
    },
  ],

  // 4. What broke or surprised you, and how you fixed it.
  whatWentWrong: "[WRITE ME] What went wrong, and how you fixed it.",

  // 5. Only numbers you can explain in an interview. No numbers is fine too.
  results: "[WRITE ME] What changed for users or the team.",
};
