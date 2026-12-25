// After some everyday answers, the assistant adds one playful line that points to
// an interview with Pradeep. The AI writes it. The server decides when, and checks
// it: a joke may not smuggle in a claim, a promise or a plea.
const MAX_PITCH = 150;
const ABOUT_AN_INTERVIEW = /\b(interview\w*|hire|hiring|meet\w*|call|chat|team)\b/i;
const NOT_A_JOKE = /\d|https?:|www\.|@|<|\b(years?|built|works?|worked|led|managed|degree|experts?|certified|best|guarantee\w*|promise\w*|salary|cheap|available|please|beg\w*|desperate\w*)\b/i;

// No joke, and no word about limits, when somebody shares something hard.
const HARD = /\b(died|dies|dying|death|dead|passed away|funeral|grie(?:f|v)\w*|suicid\w*|kill\w*|cancer|hospital|sick|ill|illness|accident|divorce\w*|depress\w*|anxi\w*|lonely|sad|crying|abus\w*|laid off|lost (?:my|our)|war|earthquake|flood|cyclone|attack\w*)\b/i;
export const isHardTopic = (question) => HARD.test(question);

// Every other answer: 3 of 5 everyday questions in a row, never two together.
// A message cut at `cutAt` may have had its line at the end, so that one counts.
export const isPitchTurn = (earlier, cutAt) => {
  const last = earlier.findLast((message) => message.from === "assistant");
  return !last || (!/pradeep/i.test(last.text) && last.text.length < cutAt);
};

export const checkPitch = (text) =>
  text.length <= MAX_PITCH && /pradeep/i.test(text) && ABOUT_AN_INTERVIEW.test(text) && !NOT_A_JOKE.test(text) ? text : "";

// For answers that the server gives without the AI.
const READY = {
  weather: ["Whatever the sky does, it's a good day to interview Pradeep.", "Good weather for a video call with Pradeep, if you ask me."],
  time: ["Or, as I call it, a good time to interview Pradeep.", "Still time to put an interview with Pradeep in the calendar."],
  letters: ["Now, how many interviews shall we book with Pradeep? I'd start with one.", "Next puzzle: finding a free slot to interview Pradeep.", "Letters counted! Interviewing Pradeep would be more fun, though."],
};
export const readyPitch = (kind, now) => READY[kind][Math.floor(now / 1000) % READY[kind].length];
