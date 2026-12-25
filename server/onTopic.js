import { FACTS } from "./facts.js";

// Asked about Kafka, the AI likes to add other work from the same job, which
// reads as if that work used Kafka too. The facts do not say so. This removes
// those sentences, because telling the AI not to was not enough. If too little is
// left, it uses the facts themselves.

const lines = FACTS.split("\n");
const listed = (label) =>
  lines.find((line) => line.startsWith(`- ${label}:`)).split(": ")[1].replace(/\.$/, "").split(", ");
// Not the languages: Pradeep uses those everywhere, so the facts rarely name them.
const TOOLS = [...listed("Data and messaging"), ...listed("Integrations and sign-in"), ...listed("Testing and observability")];

const names = (text, tool) => new RegExp(`(?<![\\w-])${tool.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?!\\w)`, "i").test(text);
const WORK = lines.slice(lines.indexOf("JOBS, NEWEST FIRST"), lines.indexOf("CERTIFICATION")).filter((line) => line.startsWith("- "));

const wordsIn = (text) => new Set((text.toLowerCase().match(/[a-z]{4,}/g) ?? []).filter((word) => word !== "pradeep"));
const percentsIn = (text) => text.match(/\d+(?=\s?(?:%|percent))/g) ?? [];

// The line of work a sentence retells, if it clearly retells one.
const sourceOf = (sentence) => {
  const words = [...wordsIn(sentence)];
  const scored = WORK.map((line) => {
    const known = wordsIn(line);
    return { line, score: words.filter((word) => known.has(word)).length / (words.length || 1) };
  });
  const best = scored.reduce((a, b) => (b.score > a.score ? b : a));
  return best.score >= 0.5 ? best.line : null;
};

const DID = "[a-z]+ed|built|cut|made|wrote|led";
// "Pradeep did A; delivered B; and built C." becomes three sentences, so each one
// can be checked by itself.
const inSentences = (answer) => answer.replace(new RegExp(`(?:;\\s+(?:and\\s+)?|,\\s+and\\s+)(?:also\\s+)?(?=(?:${DID})\\b)`, "g"), ". Pradeep ");

// The facts call these team work. The AI sometimes says Pradeep built them.
const TEAM_WORK = "harness|single sign-on|SSO";
export const asTeamWork = (answer) =>
  answer.replace(new RegExp(`\\b(?:built|designed|created|developed|made|led|implemented|delivered)(?=\\s+(?:(?:an?|the)\\s+)?(?:(?!and\\b)[\\w-]+\\s+){0,3}(?:${TEAM_WORK})\\b)`, "gi"), "contributed to");

export const onTopic = (question, answer) => {
  const asked = TOOLS.filter((tool) => names(question, tool));
  if (!asked.length) return answer;
  const aboutIt = (line) => asked.some((tool) => names(line, tool));
  const work = WORK.filter(aboutIt).map((line) => line.slice(2));
  const allowed = work.join(" ");
  const pieces = inSentences(answer).split(/(?<=[.!?])\s+(?=[A-Z])/);
  const onlyAboutIt = pieces.filter((sentence) => {
      const source = sourceOf(sentence);
      return (!source || aboutIt(source)) && percentsIn(sentence).every((n) => percentsIn(allowed).includes(n));
    });
  const kept = onlyAboutIt.length === pieces.length ? answer : onlyAboutIt.join(" ");
  if (!kept) return work.length ? work.slice(0, 2).join(" ") : `${asked.join(" and ")}: yes, on the list of tools Pradeep works with.`;
  // A bare "Yes, Pradeep has worked with Kafka." says too little.
  return /^yes\b/i.test(kept) && kept.length < 60 && work.length ? `${kept} ${work[0]}` : kept;
};
