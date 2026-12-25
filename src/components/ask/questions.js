import { certifications, profile } from "../../constants";

// The ready questions. Pradeep's own answers, written in advance: they cost
// nothing and work even when the AI is not available.
export const questions = [
  { id: "expert", short: "Main expertise?", text: "What is Pradeep an expert in?", answer: "Backend and AI engineering. Pradeep has 6+ years of experience, mainly with Ruby on Rails and Elixir, plus React and TypeScript. The deepest experience is in connecting products to other systems, secure sign-in and Kafka data pipelines. Pradeep is also a Claude Certified Architect who works with LLM evals, RAG and AI guardrails.", link: "See all skills", href: "/#skills" },
  { id: "best", short: "Best contribution?", text: "What is Pradeep's best contribution, and what was the impact?", answer: "By measured results, the strongest is the CRM sign-in work for SalesLoft. Two processes could refresh the same login token at once, which caused failures. Pradeep added Redis locking and token checks, which removed that problem and cut auth-related failures by 70%.", link: "See this job", href: "/#experience" },
  { id: "notice", short: "Notice period?", text: "What is Pradeep's notice period?", answer: "Immediate to 15 days. Pradeep can start right away or within 15 days.", link: "Contact Pradeep", href: "/#contact" },
  { id: "location", short: "Preferred location?", text: "Where would Pradeep like to work?", answer: "Chennai is the first choice. Pradeep works from home today for a company in Chennai, and is happy to relocate to Bangalore. Remote, hybrid and on-site roles are all fine.", link: "Contact Pradeep", href: "/#contact" },
];

// Where an AI answer can point to.
export const LINKS = {
  skills: { link: "See all skills", href: "/#skills" },
  experience: { link: "See the jobs", href: "/#experience" },
  work: { link: "See earlier projects", href: "/#work" },
  contact: { link: "Contact Pradeep", href: "/#contact" },
  resume: { link: "Open the resume", href: "/resume.pdf", file: true },
  github: { link: "Open Pradeep's GitHub", href: profile.githubUrl, outside: true },
  linkedin: { link: "Open Pradeep's LinkedIn", href: profile.linkedinUrl, outside: true },
  certificate: { link: "View the certificate", href: certifications[0].url, outside: true },
  // Open-Meteo asks for this credit next to its weather.
  weather: { link: "Weather data by Open-Meteo.com", href: "https://open-meteo.com/", outside: true },
};
