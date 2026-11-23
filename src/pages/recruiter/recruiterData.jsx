/*
 *  ╔══════════════════════════════════════════════════════════════════╗
 *  ║                                                                  ║
 *  ║   ███╗   ███╗ █████╗ ███╗   ██╗██╗   ██╗                         ║
 *  ║   ████╗ ████║██╔══██╗████╗  ██║██║   ██║                         ║
 *  ║   ██╔████╔██║███████║██╔██╗ ██║██║   ██║                         ║
 *  ║   ██║╚██╔╝██║██╔══██║██║╚██╗██║██║   ██║                         ║
 *  ║   ██║ ╚═╝ ██║██║  ██║██║ ╚████║╚██████╔╝                         ║
 *  ║   ╚═╝     ╚═╝╚═╝  ╚═╝╚═╝  ╚═══╝ ╚═════╝                          ║
 *  ║                                                                  ║
 *  ║                    PERSONAL PORTFOLIO                            ║
 *  ║                    Designed & Developed                          ║
 *  ║                                                                  ║
 *  ╠══════════════════════════════════════════════════════════════════╣
 *  ║                                                                  ║
 *  ║  AUTHOR    : Manu Bharadwaj                                      ║
 *  ║  GITHUB    : https://github.com/Manu577228                       ║
 *  ║  YOUTUBE   : https://www.youtube.com/@code-with-Bharadwaj        ║
 *  ║  PORTFOLIO : https://manu-bharadwaj-portfolio.vercel.app/        ║
 *  ║                                                                  ║
 *  ║  © 2026 Manu Bharadwaj. All rights reserved.                     ║
 *  ║                                                                  ║
 *  ╚══════════════════════════════════════════════════════════════════╝
 */

export const RECRUITER = {
  role: "Software Engineer",
  pitch:
    "Full-stack engineer with enterprise React experience and live Spring Boot, Django and MERN systems, load-tested with k6. LeetCode Best Global Rank 41. Teaches DSA and system design to 3K+ subscribers on YouTube.",

  openTo: "Open to software engineer roles",

  email: "bnmanubharadwaj@gmail.com",
  linkedin: "https://www.linkedin.com/in/manu-bharadwaj-3507a345/",
  github: "https://github.com/Manu577228",
  youtube: "https://www.youtube.com/@code-with-Bharadwaj",
  leetcode: "https://leetcode.com/u/mbbn/",
  location: "",
};

export const STATS = [
  {
    value: "41",
    label: "LeetCode rank",
    sub: "Best global rank",
    href: "https://leetcode.com/u/mbbn/",
  },
  {
    value: "800+",
    label: "Problems solved",
    sub: "LeetCode, in Java",
    href: "https://leetcode.com/u/mbbn/",
  },
  {
    value: "3K+",
    label: "Subscribers",
    sub: "1.9K+ YouTube videos",
    href: "https://www.youtube.com/@code-with-Bharadwaj",
  },
  {
    value: "3",
    label: "Systems load-tested",
    sub: "k6 on Vercel and Render",
  },
  {
    value: "50",
    label: "LLD problems",
    sub: "Java and Python, open source",
    href: "https://github.com/Manu577228/50-LLD-Problems-Solved",
  },
  {
    value: "200",
    label: "Algorithms",
    sub: "Open-sourced and explained",
    href: "https://github.com/Manu577228/CP-Core-Algorithms-150",
  },
];

export const WHY = [
  {
    title: "Ships full-stack",
    text: "React frontends on Spring Boot, Django and Node backends, deployed on Vercel, Render and Neon.",
  },
  {
    title: "Measures what he builds",
    text: "k6 load and stress tests on live deployments, with p95 latency, success rates and saturation points.",
  },
  {
    title: "Strong problem solving",
    text: "LeetCode Best Global Rank 41 with 800+ problems solved, and teaches DSA and system design.",
  },
];

export const EXPERIENCE = [
  {
    org: "Independent Full-Stack Development",
    role: "Full-stack developer",
    when: "Mar 2023 – Jul 2025, Nov 2025 – Present",
    link: "",
    metrics: ["30 projects", "k6 load tested", "Redis caching"],
    points: [
      "Built 30 full-stack projects in React, Next.js, Angular, Spring Boot, Django, MERN and MEAN, including an E-Shop with Stripe payments and a JWT and OTP authentication system.",
      "Shipped a URL Shortener and a Redis-cached MERN Recipe App, both load-tested with k6.",
    ],
  },
  {
    org: "Fractal Analytics",
    role: "Full Stack Engineering Intern",
    when: "Jul – Oct 2025",
    link: "https://manu-bharadwaj-expense-splitter.vercel.app/",
    metrics: ["13 REST endpoints", "0% failures", "48 ms p95", "Kafka"],
    points: [
      "Designed, built and deployed Expense Splitter across Vercel, Render and Neon: React 19, Django REST Framework, PostgreSQL, 13 REST endpoints, JWT and group-membership access control.",
      "Used exact Decimal arithmetic with server-side validation, so equal and custom splits always add up to the total.",
      "Extended it on his own in 2026 with an event-driven pipeline: Transactional Outbox, Apache Kafka, an idempotent consumer and a precomputed summary read model, run as scheduled GitHub Actions jobs.",
      "Load-tested with k6: 41,127 requests with 0% failures and 48 ms p95. Stress-tested to 200 users: 101,002 requests, 0% failures, 427 ms p95.",
    ],
  },
  {
    org: "code-with-Bharadwaj (YouTube)",
    role: "Creator and educator",
    when: "",
    link: "https://www.youtube.com/@code-with-Bharadwaj",
    metrics: ["3K+ subscribers", "1.9K+ videos"],
    points: [
      "Builds real engineering projects on camera: competitive programming, advanced algorithms, DSA and system design, with series in Java, Python and JavaScript.",
      "Open-sourced 200 algorithms, 50 low-level design problems in Java and Python, and 10 high-level design problems.",
    ],
  },
  {
    org: "Allstate India",
    role: "Software Engineer",
    when: "Nov 2022 – Mar 2023",
    link: "",
    metrics: ["React", "Jenkins"],
    points: [
      "Implemented dashboard and UI changes for DRROP (Data Registration Registry and Orchestration Processor) using React, HTML and CSS.",
      "Contributed to the Jenkins CI/CD setup and to minutes-of-meeting discussions about React changes.",
    ],
  },
  {
    org: "TechChef's Software",
    role: "Consultant",
    when: "Sep 2021 – Nov 2022",
    link: "",
    metrics: ["Dell EMC", "Intuit", "JPMorgan Chase"],
    points: [
      "Dell EMC: implemented React UI changes in a Micro Frontend application, took part in architecture discussions, and used Confluence for documentation.",
      "Intuit (QuickBooks): built React component and CSS changes with Context API and Hooks, helped with the JavaScript-to-TypeScript migration, updated Jest and Enzyme tests, and tracked work in Jira.",
      "JPMorgan Chase: contributed React and CSS changes to an existing codebase.",
    ],
  },
  {
    org: "Fidelitus Corp",
    role: "Executive IT",
    when: "Jan 2021 – Jul 2021",
    link: "",
    metrics: ["Intern to full-time in 1 month"],
    points: [
      "Joined as an intern and moved to a full-time role after one month.",
      "Built an internal authentication system and turned provided designs into interfaces using React, HTML, CSS and vanilla JavaScript.",
    ],
  },
];

export const EDUCATION = [
  {
    name: "Bachelor of Engineering (B.E.)",
    where: "Visvesvaraya Technological University",
    when: "2018",
  },
];

export const CERTIFICATIONS = [];

export const OPEN_SOURCE = [
  {
    title: "Low-level design",
    text: "50 solved problems in Java and Python, all explained on YouTube.",
    href: "https://github.com/Manu577228/50-LLD-Problems-Solved",
  },
  {
    title: "High-level design",
    text: "10 solved system design problems on real-world systems asked in SDE interviews.",
    href: "https://github.com/Manu577228/Important-HLD-Problems",
  },
  {
    title: "Competitive programming",
    text: "Around 200 algorithms: 150 advanced and 47 extreme, on niche topics.",
    href: "https://github.com/Manu577228/CP-Core-Algorithms-150",
  },
];

export const SKILLS = [
  {
    group: "Languages",
    items: ["Java", "Python", "JavaScript", "TypeScript", "HTML", "CSS"],
  },
  {
    group: "Backend",
    items: [
      "Spring Boot",
      "Django",
      "FastAPI",
      "Node.js",
      "Express.js",
      "REST APIs",
      "GraphQL",
      "Microservices",
      "Apache Kafka",
    ],
  },
  {
    group: "Frontend",
    items: [
      "React",
      "Redux",
      "Angular",
      "Next.js",
      "Micro Frontends",
      "Tailwind CSS",
      "Material UI",
      "Vite",
      "Jest",
      "Enzyme",
    ],
  },
  {
    group: "Databases and DevOps",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Docker",
      "Jenkins",
      "AWS EC2",
      "Git",
      "CI/CD",
      "k6",
    ],
  },
  {
    group: "Core concepts",
    items: ["Data Structures", "Algorithms", "System Design", "OOP"],
  },
  {
    group: "AI-assisted development",
    items: ["ChatGPT", "Google Gemini", "Claude", "GitHub Copilot"],
  },
];

export const FEATURED = [
  {
    title: "URL Shortener Service",
    link: "https://url-shortener-frontend-by-manu.vercel.app/",
    repo: "https://github.com/Manu577228/FullStack-27-Bharadwaj.ly",
    pitch:
      "Full-stack shortener with stateless JWT auth, 8-character short codes and public 302 redirects. Dockerized, deployed on Vercel, Render and Neon, and load-tested with k6: 6,329 requests, 99.95% success.",
    stack: ["React", "Spring Boot", "PostgreSQL", "JWT", "Docker", "k6"],
  },
  {
    title: "Expense Splitter",
    link: "https://manu-bharadwaj-expense-splitter.vercel.app/",
    repo: "https://github.com/Manu577228/FullStack-21-Expense-Splitter-Fractal",
    pitch:
      "Live group expense platform from the Fractal Analytics internship. JWT and access control, exact split maths, and a Kafka event pipeline added in 2026.",
    stack: ["React", "Django REST", "PostgreSQL", "JWT", "Kafka"],
  },
  {
    title: "Recipe Management",
    link: "https://mern-recipe-info-manu-bharadwaj.vercel.app/",
    repo: "https://github.com/Manu577228/Fullstack-6-series-2-MERN-Recipe-App",
    pitch:
      "MERN recipe manager with Redis cache-aside caching, owner-scoped JWT access and k6 load testing: 98.3% of reads served from cache, 390 ms p95.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Redis", "JWT", "k6"],
  },
];

export const FRONTEND = [
  {
    title: "Bharadwaj Movies",
    link: "https://manu-bharadwaj-react-movie-tmdb.vercel.app/",
    repo: "https://github.com/Manu577228/React-Movie-App",
    pitch:
      "Movie browsing app on the TMDB API. A Trie powers fast prefix search and an LRU cache holds search results and movie details, cutting API calls.",
    stack: ["React", "Redux", "Vite", "TMDB API"],
  },
  {
    title: "Crypto Coin Details",
    link: "https://bharadwaj-crypto-currency.vercel.app/",
    repo: "https://github.com/Manu577228/React-crypto-coin-Details",
    pitch: "Crypto coin details app built in React.",
    stack: ["React"],
  },
  {
    title: "Bharadwaj Dashboard",
    link: "https://react-bharadwaj-dashboard.vercel.app/",
    repo: "https://github.com/Manu577228/React-Bharadwaj-Dashboard",
    pitch: "Dashboard interface built in React.",
    stack: ["React"],
  },
  {
    title: "Vanilla JS Image Editor",
    link: "https://bharadwaj-image-editor.vercel.app/",
    repo: "https://github.com/Manu577228/Vanilla-JS-Image-Editor-App",
    pitch: "Browser image editor written in plain JavaScript, no framework.",
    stack: ["JavaScript", "HTML", "CSS"],
  },
];

export const FOCUS = {
  backend: {
    label: "Backend",
    techs: ["Spring Boot", "Django", "Django REST", "Django-Stack", "Node.js"],
  },
  frontend: {
    label: "Frontend",
    techs: ["React", "Angular", "Next.js"],
  },
  fullstack: { label: "Full-stack", techs: [] },
  java: { label: "Java", techs: ["Spring Boot"] },
  python: {
    label: "Python",
    techs: ["Django", "Django REST", "Django-Stack"],
  },
};

export const STACKS = {
  "URL Shortener Service": ["React", "Spring Boot", "PostgreSQL"],
  "Inshorts Clone": ["React", "Node.js", "Express", "MongoDB"],
  "Google Docs Clone": ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
  "Expense Splitter": ["React", "Django REST", "PostgreSQL"],
  "Mr Authy": ["React", "Spring Boot", "MySQL"],
  "Bharadwaj AI Chatbot": ["React", "Django-Stack", "SQLite"],
  "Cricket Info": ["Angular", "Spring Boot", "MySQL"],
  "Student Details App": ["React", "Spring Boot", "MySQL"],
  "Recipe Management": ["React", "Node.js", "Express", "MongoDB", "Redis"],
  "Next.js CRUD Notes": ["Next.js", "MongoDB"],
  "MEAN Task Management": ["Angular", "Node.js", "Express", "MongoDB"],
  "E-Shop": ["React", "Sanity.io", "Content Lake"],
};
