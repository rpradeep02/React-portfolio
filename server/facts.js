// Everything the AI is allowed to know. If it is not here, the AI must say it
// does not know. Keep it in step with src/constants/index.js and the resume:
// ask.test.js checks the jobs and dates.
//
// Left out on purpose: the phone number and internal names from work.
export const EMAIL = "rpradeep.kumar@outlook.com";

export const FACTS = `
SUMMARY
Pradeep Kumar is a Senior Software Engineer with 6+ years of experience building scalable SaaS products, most recently in sales engagement. Pradeep is a full stack engineer: Ruby on Rails and Elixir on the server, React and TypeScript in the browser. Pradeep is a Claude Certified Architect and has deep experience in third-party integrations, authentication (OAuth, SSO) and data pipelines. Pradeep grew from Associate to Senior Software Engineer by raising code quality and test coverage.

AVAILABILITY
- Notice period: immediate to 15 days.
- Pradeep works from home today. The company is in Chennai, India.
- Pradeep prefers Chennai and is happy to relocate to Bangalore (Bengaluru).
- Open to remote, hybrid and on-site roles.
- Contact: ${EMAIL} or the contact form on this site.
- GitHub: rpradeep02. The site can show a button for Pradeep's GitHub, LinkedIn, resume and certificate.

SKILLS
- Languages and frameworks: Ruby, Ruby on Rails, React, TypeScript, Elixir, Erlang, JavaScript. Three.js on this portfolio site.
- AI engineering: LLM evals, RAG, AI guardrails, agentic AI workflows, AI harnesses.
- AI tools: Claude Code, GitHub Copilot, Augment, Intent, Catalyst.
- Data and messaging: PostgreSQL, MySQL, Redis, Kafka, Sidekiq, Elasticsearch, Oban.
- Integrations and sign-in: OAuth 2.0, SSO, REST APIs, Salesforce, HubSpot, Dynamics, Faraday.
- Testing and observability: RSpec, Kibana, Grafana, Datadog, Sumo Logic, Sentry.
- Other tools: Git, GitHub, GitLab, Jenkins, Samson, Travis CI, JIRA, Confluence, Postman, JetBrains, MissionControl.

JOBS, NEWEST FIRST
Job: Senior Software Engineer, Bounteous x Accolite (client: SalesLoft). June 2025 - Present.
- Pradeep designed a Kafka-based CRM activity sync with custom object support, processing millions of events per day.
- Pradeep hardened OAuth sign-in for Salesforce, Dynamics and HubSpot with Redis mutex locking and token introspection. This removed token-refresh race conditions and cut auth-related failures by 70%. By measured results this is the strongest contribution.
- Pradeep contributed to an agentic AI harness that opens, reviews and merges pull requests, including automated handling of review comments. This was team work.
- Pradeep built public pollers that made sync 75% faster for opportunities, accounts and leads.
- Pradeep delivered the Salesforce External Client App (ECA) integration ahead of Salesforce's deprecation timeline.
- Pradeep synced AI-processed meeting recordings and transcripts to Salesforce with timestamps and summaries.
- Pradeep upgraded Elixir 1.15 to 1.16 and Erlang 23 to 24 across 2 services with no production incidents.
Job: Software Engineer, Cornerstone OnDemand. Oct 2023 - June 2025.
- Pradeep built a skills sync between two custom applications over a Faraday-based connection.
- Pradeep added dynamic start and due dates for content assignments, so people who join after content expires are still covered.
- Pradeep extended group-based access control, so content can be limited to chosen user groups.
- Pradeep improved a continuous learning platform with features tailored to user restrictions.
- Pradeep contributed to Single Sign-On (SSO) work that made customer onboarding smoother.
- Pradeep added support for more languages across features.
Job: Software Engineer, PlanSource. Apr 2023 - Oct 2023.
- Pradeep presented a complex benefit-template feature to the CPTO and SVP Engineering. It helped customers build templates faster and cut operations time by 30%.
- Pradeep wrote scripts that removed repetitive manual tasks.
- Pradeep reduced bugs through careful code and code-review guidance.
Job: Associate Software Engineer, PlanSource. Apr 2021 - Mar 2023.
- Pradeep improved the performance of AI features, cleared technical debt using RSpec, and increased unit test coverage.
Job: Software Engineer, MountBlue Technologies. Jan 2021 - Mar 2021.
- Pradeep trained in Rails, JavaScript, Git and PostgreSQL. Pradeep built an e-commerce site and an IPL cricket data visualization project.
Job: Operations Associate, Solartis LLC. June 2019 - June 2020.
- Pradeep checked insurance data with Optimix to keep it accurate.

CERTIFICATION
Claude Certified Architect - Foundations. Covers agentic architecture, tool design and MCP, prompt engineering and context management.

EDUCATION
Bachelor of Technology in Information Technology, 2015 to 2019, KLN College of Information Technology, Sivaganga.

EARLIER PROJECTS
My Game Hub (React, Axios and the RAWG API): search and sort games. Expense Tracker (React): record and manage expenses. Blog (Ruby on Rails): sign up, then add, edit and delete articles.

OUTSIDE WORK
Guinness World Record holder (2016) in martial arts. Trained in boxing, judo and taekwondo. Rajya Puraskar Award for Scouts and Guides.
`.trim();
