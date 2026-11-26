import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  // typescript,
  html,
  ruby,
  rails,
  mysql,
  rspec,
  css,
  reactjs,
  tailwind,
  git,
  elasticsearch,
  PostgresSQL,
  plansource,
  expense,
  gamehub,
  blog,
  quiz,
  contact,
  // threejs,
  mountblue,
  solartis,
  csod,
  bounteous,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "experience",
    title: "Experience",
  },
  {
    id: "skills",
    title: "Skills",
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

const services = [
  {
    title: "Ruby on Rails",
    icon: mobile,
  },
  {
    title: "Ruby",
    icon: creator,
  },
  {
    title: "React",
    icon: web,
  },
  {
    title: "Rspec",
    icon: backend,
  },
 
];

const technologies = [
  {
    name: "Ruby",
    icon: ruby,
  },
  {
    name: "Rails",
    icon: rails,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Rpsec",
    icon: rspec,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "ElasticSearch",
    icon: elasticsearch,
  },
  {
    name: "PostgresSQL",
    icon: PostgresSQL,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },

];

const experiences = [
  {
    title: "Senior Software Engineer",
    company_name: "Bounteous x Accolite",
    icon: bounteous,
    iconBg: "#383E56",
    date: "June 2025 - Present",
    points: [
      "Enhanced SalesLoft's Conversation Intelligence by improving how AI-processed meeting recordings and transcriptions are synced to the Salesforce. This included adding timestamps and summaries so that all conversation insights are easily accessible.",
      "Upgraded our Elixir and Erlang environments (Elixir from 1.15 to 1.16 and Erlang from 23 to 24) to ensure a more stable and efficient system.",
      "Enhanced OAuth integrations across Salesforce, Dynamics, and HubSpot with Redis mutex locking, token introspection, and authentication flow improvements",
      "Implemented Salesforce External Client App (ECA) integration for secure OAuth-based connectivity.",
      "Implemented Turnpike in our Elixir repository, enabling the use of Kafka messages to streamline CRM activity syncing, including support for custom objects.",
      "Earned the Claude Certified Architect - Foundations certification, strengthening AI-assisted software architecture expertise",
      "Developed a public Polar endpoint aggregating CRM entities such as opportunities, accounts, and leads, ensuring faster, more reliable syncing between SalesLoft and external CRM platforms.",
      "Improved error handling and observability within our CRM sync processes, increasing system resilience and data accuracy for users managing high-volume integrations.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "CornerStone Ondemand",
    icon: csod,
    iconBg: "#383E56",
    date: "Oct 2023 - June 2025",
    points: [
      "Worked on Single Sign-On (SSO), improving user authentication and streamlining onboarding processes.",
      "Contributed to multilingual support across features, enhancing application accessibility for diverse users.",
      "Engineered a feature to sync skills between two custom-built applications using Faraday connection, ensuring seamless data integration.",
      "Enhanced a continuous learning platform by adding new features and improvements tailored to user restrictions, driving engagement and personalization.",
      "Implemented dynamic date functionality for content assignments, automatically calculating start and due dates based on the assignment date to accommodate users joining post content expiration.",
      "Enhanced group-based access control, enabling exclusive content availability to specified user groups."
    ],
  },
  {
    title: "Software Engineer",
    company_name: "PlanSource",
    icon: plansource,
    iconBg: "#383E56",
    date: "Jun 2023 - Oct 2023",
    points: [
      "Presented a complex feature to CPTO and SVP Engineering, that helped customers create Benefit templates faster and reduced the operations time by 30%.",
      "Excelled at writing high-quality code with minimum discrepancies which significantly reduced SDLC bugs for the scrum team.",
      "Improved coverages of RSpec and Unit tests on the code base.",
      "Developed automated scripts to simplify common tasks and reduce manual effort.",
      "Shared a good rapport with the team and helped them improve code quality and ensure adherence to best practices.",
      "Improved database performance through query optimization and indexing.",
    ],
  },
  {
    title: "Associate Software Engineer",
    company_name: "plansource",
    icon: plansource,
    iconBg: "#E6DEDD",
    date: "Apr 2021 - Jun 2023",
    points: [
      "Optimized code to improve the performance of AI features.",
      "Fixed Bugs from Engineering Backlog in the application, changing/modifying code based on the requirement.",
      "Resolved technical debt issues with RSpec and unit tests on the code base.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "MountBlue Technologies",
    icon: mountblue,
    iconBg: "#383E56",
    date: "Jan 2021 - Mar 2021",
    points: [
      "Trained in Ruby on Rails, JavaScript, Git, and PostgreSQL.",
      "Developed a robust E-Commerce site and blog utilizing Ruby on Rails as the backend framework.",
      "Developed a Ruby-based IPL data project incorporating JavaScript for interactive data visualization of IPL matches.",
    ],
  },
  {
    title: "Operations Associate",
    company_name: "Solartis LLC",
    icon: solartis,
    iconBg: "#E6DEDD",
    date: "May 2019 - May 2020",
    points: [
      "Responsible for ensuring the delivery of high-quality products through data verification using Optimix.",
    ],
  },
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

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

export { services, technologies, experiences, testimonials, projects };