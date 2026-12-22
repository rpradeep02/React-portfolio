// SAMPLE ANSWERS: written by hand until the real assistant is connected. Do not
// put this on the live site before then: the page calls it an AI assistant.
// The first two come from the resume; notice period and location from Pradeep.
export const questions = [
  { id: "expert", short: "Main expertise?", text: "What is Pradeep an expert in?", answer: "Backend engineering, mainly in Ruby on Rails and Elixir. Pradeep has 6+ years of experience, with the most depth in connecting products to other systems, secure sign-in (OAuth and SSO), and moving data with Kafka, Redis and Sidekiq.", link: "See all skills", href: "/#skills" },
  { id: "best", short: "Best contribution?", text: "What is Pradeep's best contribution, and what was the impact?", answer: "By measured results, the strongest is the CRM sign-in work for SalesLoft. Two processes could refresh the same login token at once, which caused failures. Pradeep added Redis locking and token checks, which removed that problem and cut auth-related failures by 70%.", link: "See this job", href: "/#experience" },
  { id: "notice", short: "Notice period?", text: "What is Pradeep's notice period?", answer: "Immediate to 15 days. Pradeep can start right away or within 15 days.", link: "Contact Pradeep", href: "/#contact" },
  { id: "location", short: "Preferred location?", text: "Where would Pradeep like to work?", answer: "Chennai is the first choice, and Pradeep is happy to relocate to Bangalore. Remote, hybrid and on-site roles are all fine.", link: "Contact Pradeep", href: "/#contact" },
];
