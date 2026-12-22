import {
  plansource,
  expense,
  gamehub,
  blog,
  quiz,
  contact,
  mountblue,
  solartis,
  csod,
  bounteous,
} from "../assets";

// Hero links and contact details. An empty value is hidden on the live site
// (`npm run dev` shows it as a dashed placeholder).
export const profile = {
  // TODO(Pradeep): /resume does not exist yet and returns a 404 on Vercel. Until
  // the resume page is built, either leave this empty or put a PDF in public/
  // and point to it, for example "/resume.pdf".
  resumeUrl: "/resume.pdf",
  // Taken from your project links. Check it is the profile you want to show.
  githubUrl: "https://github.com/rpradeep02",
  // TODO(Pradeep): your LinkedIn profile URL.
  linkedinUrl: "https://www.linkedin.com/in/pradeep-kumar-51602417b/",
  // The address the contact form already showed when sending failed.
  email: "rpradeep.kumar@outlook.com",
  // TODO(Pradeep): the role you want and your location preference. Shown under
  // the hero buttons once filled in.
  openTo: "",
};

export const navLinks = [
  {
    id: "skills",
    title: "Skills",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

// The highlighted card at the top of Skills.
const aiSkills = {
  title: "AI engineering",
  text: "I helped build an AI agent at work that opens, reviews and merges pull requests.",
  skills: ["LLM evals", "RAG", "AI guardrails", "Agentic AI workflows", "AI harnesses"],
  tools: ["Claude Code", "GitHub Copilot", "Augment", "Intent", "Catalyst"],
  certified: ["Agentic architecture", "Tool design and MCP", "Prompt engineering", "Context management"],
};

const skillGroups = [
  {
    category: "Languages",
    skills: ["Ruby", "Elixir", "Erlang", "TypeScript", "JavaScript"],
  },
  {
    category: "Frameworks",
    skills: ["Ruby on Rails", "React", "Three.js"],
  },
  {
    category: "Data",
    skills: ["MySQL", "PostgreSQL", "Redis", "Elasticsearch"],
  },
  {
    category: "Messaging",
    skills: ["Kafka", "Sidekiq", "Oban"],
  },
  {
    category: "Integrations",
    skills: ["REST APIs", "Salesforce APIs", "HubSpot APIs", "Dynamics APIs", "Faraday"],
  },
  {
    category: "Authentication",
    skills: ["OAuth 2.0", "SSO", "Token introspection", "Group-based access control"],
  },
  {
    category: "Observability",
    skills: ["Kibana", "Grafana", "Datadog", "Sumo Logic", "Sentry"],
  },
  {
    category: "Testing and tools",
    skills: ["RSpec", "Unit testing", "Git", "GitHub", "GitLab", "Jenkins", "Samson", "Travis CI", "JIRA", "Confluence", "Postman", "JetBrains", "MissionControl"],
  },
];

// Each role lists its three strongest points first.
// TODO(Pradeep): the PlanSource dates match your resume. Check the other dates.
const experiences = [
  {
    // TODO(Pradeep): the hero and nav say "Senior Backend Engineer". Check that
    // this title and company match your resume.
    title: "Senior Software Engineer",
    company_name: "Bounteous x Accolite",
    icon: bounteous,
    iconBg: "#383E56",
    date: "June 2025 - Present",
    // What the card shows first. `points` below are the full details.
    summary: {
      big: "70% fewer",
      text: "sign-in failures across Salesforce, Dynamics and HubSpot.",
      short: ["Kafka sync for millions of CRM events a day", "CRM records synced 75% faster", "An AI agent that opens, reviews and merges pull requests"],
    },
    points: [
      "Designed a Kafka-based CRM activity sync with custom object support, processing millions of events per day.",
      "Hardened OAuth flows for Salesforce, Dynamics, and HubSpot using Redis mutex locking and token introspection, eliminating token-refresh race conditions and cutting auth-related failures by 70%.",
      "Contributed to implementing an agentic AI harness that opens, reviews, and merges pull requests, including automated handling of review comments.",
      "Built public pollers that improved sync speed by 75% for opportunities, accounts, and leads.",
      "Delivered Salesforce External Client App (ECA) integration, enabling secure OAuth connectivity for customers ahead of Salesforce's deprecation timeline.",
      "Synced AI-processed meeting recordings and transcripts to Salesforce with timestamps and summaries.",
      "Upgraded Elixir 1.15 to 1.16 and Erlang 23 to 24 across 2 services with no production incidents.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Cornerstone OnDemand",
    icon: csod,
    iconBg: "#383E56",
    date: "Oct 2023 - June 2025",
    // What the card shows first. `points` below are the full details.
    summary: {
      big: "Single sign-on",
      text: "work that made customer onboarding smoother.",
      short: ["Skills kept in sync between two apps", "Content limited to chosen user groups", "Support for more languages"],
    },
    points: [
      // TODO(Pradeep): number: customer orgs using SSO, or onboarding time saved.
      "Worked on Single Sign-On (SSO), improving user authentication and streamlining onboarding processes.",
      // TODO(Pradeep): number: skills or records synced.
      "Engineered a feature to sync skills between two custom-built applications using Faraday connection, ensuring seamless data integration.",
      // TODO(Pradeep): number: user groups or customer orgs covered.
      "Enhanced group-based access control, enabling exclusive content availability to specified user groups.",
      "Implemented dynamic date functionality for content assignments, automatically calculating start and due dates based on the assignment date to accommodate users joining post content expiration.",
      "Enhanced a continuous learning platform by adding new features and improvements tailored to user restrictions, driving engagement and personalization.",
      "Contributed to multilingual support across features, enhancing application accessibility for diverse users.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "PlanSource",
    icon: plansource,
    iconBg: "#383E56",
    date: "Apr 2023 - Oct 2023",
    // What the card shows first. `points` below are the full details.
    summary: {
      big: "30% less",
      text: "operations time, with a feature I presented to senior leaders.",
      short: ["Faster database queries", "Scripts that replaced manual tasks", "Better RSpec coverage"],
    },
    points: [
      // TODO(Pradeep): check you can explain how the 30% was measured.
      "Presented a complex feature to CPTO and SVP Engineering, that helped customers create Benefit templates faster and reduced the operations time by 30%.",
      // TODO(Pradeep): number: query or page time before and after.
      "Improved database performance through query optimization and indexing.",
      // TODO(Pradeep): number: test coverage before and after.
      "Improved coverages of RSpec and Unit tests on the code base.",
      // TODO(Pradeep): number: manual hours saved.
      "Developed automated scripts to simplify common tasks and reduce manual effort.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company_name: "PlanSource",
    icon: plansource,
    iconBg: "#E6DEDD",
    date: "Apr 2021 - Mar 2023",
    // What the card shows first. `points` below are the full details.
    summary: {
      big: "Faster AI",
      text: "features, by improving the code behind them.",
      short: ["Technical debt cleared with RSpec", "More unit test coverage"],
    },
    points: [
      // TODO(Pradeep): number: how much faster the AI features became.
      "Optimized code to improve the performance of AI features.",
      "Resolved technical debt issues with RSpec and unit tests on the code base.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "MountBlue Technologies",
    icon: mountblue,
    iconBg: "#383E56",
    date: "Jan 2021 - Mar 2021",
    // What the card shows first. `points` below are the full details.
    summary: {
      big: "First Rails apps",
      text: "an online shop and a blog.",
      short: ["Charts for IPL cricket match data", "Trained in Rails, JavaScript and PostgreSQL"],
    },
    points: [
      "Developed a robust E-Commerce site and blog utilizing Ruby on Rails as the backend framework.",
      "Developed a Ruby-based IPL data project incorporating JavaScript for interactive data visualization of IPL matches.",
      "Trained in Ruby on Rails, JavaScript, Git, and PostgreSQL.",
    ],
  },
  {
    title: "Operations Associate",
    company_name: "Solartis LLC",
    icon: solartis,
    iconBg: "#E6DEDD",
    date: "June 2019 - June 2020",
    // What the card shows first. `points` below are the full details.
    summary: {
      big: "Clean data",
      text: "checked with Optimix before delivery.",
      short: [],
    },
    points: [
      "Responsible for ensuring the delivery of high-quality products through data verification using Optimix.",
    ],
  },
];

const certifications = [
  {
    name: "Claude Certified Architect - Foundations",
    url: "https://www.credly.com/badges/f5ca184d-1ef4-42ae-8e9e-9886e7d2adaa/linked_in_profile",
  },
];

// "Earlier work". Projects marked `hidden` are kept here but not shown.
const projects = [
  {
    name: "My Game Hub",
    description:
      "This is a game-hub application using React, Axios for request and response, and the RAWG API, where users can search for games, choose from genres based on game type, order by relevance, and sort by platform.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      },
      {
        name: "Axios",
        color: "green-text-gradient",
      },
      {
        name: "RAWGApi",
        color: "pink-text-gradient",
      },
    ],
    image: gamehub,
    source_code_link: "https://github.com/rpradeep02/Game-Hub-React",
  },
  {
    name: "Expense Tracker",
    description:
        "This is a React-based Expense App. The main objective of this project is to allow users to sign up or log in and manage their expenses online. They can add, edit, and delete expenses, keeping track of their financial records.",
    tags: [
      {
        name: "react",
        color: "blue-text-gradient",
      }
    ],
    image: expense,
    source_code_link: "https://github.com/rpradeep02/Expense-app",
  },
  {
    name: "Blog",
    description:
      "This is a Ruby on Rails-based blog. The main objective of this project is to allow users to sign up and log in, and then add, edit, and delete articles online. All the articles added by users will be visible on the homepage.",
    tags: [
      {
        name: "Ruby on Rails",
        color: "blue-text-gradient",
      },
      {
        name: "Ruby",
        color: "green-text-gradient",
      },
      {
        name: "sqlite3",
        color: "pink-text-gradient",
      },
    ],
    image: blog,
    source_code_link: "https://github.com/rpradeep02/blog",
  },
  {
    name: "Online Quiz",
    hidden: true,
    description:
      "This is a Django based Online_quiz. The main objective of this project is, the User can attend quiz(MCQ) through online after creating an account or already existing account.",
    tags: [
      {
        name: "Django",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "green-text-gradient",
      },
      {
        name: "MYSQL",
        color: "pink-text-gradient",
      },
    ],
    image: quiz,
    source_code_link: "https://github.com/rpradeep02/Online_quiz",
  },
  {
    name: "Contact List App",
    hidden: true,
    description:
      "This is a Django based Contact-List-app. The main objective of this project is, the User can search for the particular contact and add,edit,delete contacts through online",
    tags: [
      {
        name: "Django",
        color: "blue-text-gradient",
      },
      {
        name: "python",
        color: "green-text-gradient",
      },
      {
        name: "MYSQL",
        color: "pink-text-gradient",
      },
    ],
    image: contact,
    source_code_link: "https://github.com/rpradeep02/Contact-List-app",
  },
];

export { aiSkills, skillGroups, experiences, certifications, projects };
