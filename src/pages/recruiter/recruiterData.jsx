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

/* Design-system copy for the recruiter "signal deck" shell. */
export const SIGNAL = {
  code: "MB / SIGNAL DECK",
  edition: "Recruiter edition — 2026",
  contact: "08 / Open channel",
  status: "Available for software engineer roles",
  response: "Usually replies within 24 hours",
  focus: "Backend · Full-stack",
  stack: "React · Java · Python · Spring Boot",
  coverage: [
    { label: "Full-stack delivery", value: 92 },
    { label: "Performance testing", value: 86 },
    { label: "DSA / system design", value: 95 },
  ],
  log: [
    { time: "NOW", text: "Open to software engineer roles", tone: "live" },
    { time: "2026", text: "Kafka pipeline shipped to Expense Splitter", tone: "build" },
    { time: "#41", text: "Best global LeetCode rank", tone: "rank" },
  ],
};

export const STATS = [
  {
    value: "41",
    label: "LeetCode rank",
    sub: "Best global rank",
    spark: [3, 5, 4, 7, 9, 8],
    href: "https://leetcode.com/u/mbbn/",
  },
  {
    value: "800+",
    label: "Problems solved",
    sub: "LeetCode, in Java",
    spark: [2, 4, 5, 7, 8, 10],
    href: "https://leetcode.com/u/mbbn/",
  },
  {
    value: "3K+",
    label: "Subscribers",
    sub: "1.9K+ YouTube videos",
    spark: [2, 3, 5, 6, 8, 10],
    href: "https://www.youtube.com/@code-with-Bharadwaj",
  },
  {
    value: "3",
    label: "Systems load-tested",
    sub: "k6 load and stress tests",
    spark: [4, 4, 6, 6, 8, 8],
  },
  {
    value: "50",
    label: "LLD problems",
    sub: "Java and Python, open source",
    spark: [3, 6, 5, 8, 7, 9],
    href: "https://github.com/Manu577228/50-LLD-Problems-Solved",
  },
  {
    value: "197",
    label: "Algorithms",
    sub: "150 advanced + 47 extreme, open-sourced",
    spark: [2, 5, 4, 8, 7, 10],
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
    text: "k6 load and stress tests, with p95 latency and success rates reported for each system.",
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
      "Open-sourced 197 algorithms, 50 low-level design problems in Java and Python, and 10 high-level design problems.",
    ],
  },
  {
    org: "Allstate India",
    role: "Software Engineer",
    when: "Nov 2022 – Mar 2023",
    link: "",
    metrics: ["React", "HTML and CSS", "Jenkins"],
    points: [
      "Implemented dashboard and UI changes for DRROP (Data Registration Registry and Orchestration Processor) using React, HTML and CSS.",
      "Helped set up Jenkins CI/CD and took part in minutes-of-meeting (MOM) discussions about React changes.",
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
      "MS SQL",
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
    title: "AgentEscrow",
    link: "https://web-manu-bharadwajs-projects.vercel.app/",
    repo: "https://github.com/Manu577228/AgentEscrow",
    demo: "https://vimeo.com/1256453498?share=copy&fl=sv&fe=ci",
    pitch: "Stellar Testnet escrow for autonomous AI-agent deliverables. Rust Soroban contract verifies SHA-256 commitments for settlement, supports deadline refunds, and exposes live on-chain evidence. 14 contract tests, 20 SDK tests, and eight successful Testnet transactions.",
    stack: ["Rust", "Soroban", "Stellar", "Next.js", "FastAPI", "Ollama"],
  },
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
  "AgentEscrow": ["Rust", "Soroban", "Stellar", "Next.js", "FastAPI", "Ollama"],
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

export const CHECK = [
  {
    value: "#41",
    label: "LeetCode Best Global Rank",
    to: "LeetCode profile",
    href: "https://leetcode.com/u/mbbn/",
  },
  {
    value: "48 ms",
    label: "p95 latency in the Expense Splitter k6 load test",
    to: "Live Expense Splitter",
    href: "https://manu-bharadwaj-expense-splitter.vercel.app/",
  },
  {
    value: "197",
    label: "Algorithms open-sourced on GitHub",
    to: "CP Core Algorithms repo",
    href: "https://github.com/Manu577228/CP-Core-Algorithms-150",
  },
];

export const KINDS = ["Live", "Source", "Profile", "Résumé"];

export const PROOF = [
  {
    claim: "LeetCode Best Global Rank 41 and 800+ problems solved in Java",
    viz: { type: "count", display: "#41", label: "global rank", sub: "800+ problems solved in Java" },
    detail: "Rank, solved count and submission history are public on the profile.",
    kinds: ["Profile"],
    links: [{ label: "LeetCode profile", href: "https://leetcode.com/u/mbbn/" }],
  },
  {
    claim: "3K+ YouTube subscribers and 1.9K+ videos",
    viz: { type: "count", display: "3K+", label: "subscribers", sub: "1.9K+ videos published" },
    detail: "Public channel teaching DSA, system design and full-stack projects.",
    kinds: ["Profile"],
    links: [
      {
        label: "YouTube channel",
        href: "https://www.youtube.com/@code-with-Bharadwaj",
      },
    ],
  },
  {
    claim: "Expense Splitter shipped end to end during the Fractal Analytics internship",
    viz: { type: "count", display: "13", label: "REST endpoints", sub: "React 19, Django REST, PostgreSQL" },
    detail:
      "React 19, Django REST Framework, PostgreSQL, 13 REST endpoints, JWT and group-membership access control. Live on Vercel, Render and Neon.",
    kinds: ["Live", "Source"],
    links: [
      {
        label: "Live app",
        href: "https://manu-bharadwaj-expense-splitter.vercel.app/",
      },
      {
        label: "Source code",
        href: "https://github.com/Manu577228/FullStack-21-Expense-Splitter-Fractal",
      },
    ],
  },
  {
    claim: "Kafka event pipeline added to Expense Splitter in 2026",
    viz: { type: "split", display: "4", label: "pipeline parts", parts: [{ label: "Transactional Outbox", value: 1 }, { label: "Apache Kafka", value: 1 }, { label: "Idempotent consumer", value: 1 }, { label: "Summary read model", value: 1 }] },
    detail:
      "Transactional Outbox, Apache Kafka, an idempotent consumer and a precomputed summary read model, run as scheduled GitHub Actions jobs.",
    kinds: ["Source"],
    links: [
      {
        label: "Source code",
        href: "https://github.com/Manu577228/FullStack-21-Expense-Splitter-Fractal",
      },
    ],
  },
  {
    claim: "k6 load test on Expense Splitter: 41,127 requests, 0% failures, 48 ms p95",
    viz: { type: "arc", value: 48, max: 500, display: "48 ms", label: "p95 latency", sub: "41,127 requests, 0% failed. Scale 0 to 500 ms" },
    detail: "50 virtual users on read endpoints, with the backend run locally.",
    kinds: ["Live", "Résumé"],
    links: [
      {
        label: "Live app",
        href: "https://manu-bharadwaj-expense-splitter.vercel.app/",
      },
      { label: "Résumé", resume: true },
    ],
  },
  {
    claim: "k6 stress test to 200 users: 101,002 requests, 0% failures, 427 ms p95",
    viz: { type: "arc", value: 427, max: 500, display: "427 ms", label: "p95 latency", sub: "101,002 requests, 0% failed. Scale 0 to 500 ms" },
    detail: "Same read endpoints as the load test, with the backend run locally.",
    kinds: ["Live", "Résumé"],
    links: [
      {
        label: "Live app",
        href: "https://manu-bharadwaj-expense-splitter.vercel.app/",
      },
      { label: "Résumé", resume: true },
    ],
  },
  {
    claim: "URL Shortener: 6,329 k6 requests with 99.95% success",
    viz: { type: "ring", value: 99.95, display: "99.95%", label: "success", sub: "6,329 requests" },
    detail:
      "Stateless JWT auth, 8-character short codes and public 302 redirects. Dockerized, on Vercel, Render and Neon.",
    kinds: ["Live", "Source"],
    links: [
      {
        label: "Live app",
        href: "https://url-shortener-frontend-by-manu.vercel.app/",
      },
      {
        label: "Source code",
        href: "https://github.com/Manu577228/FullStack-27-Bharadwaj.ly",
      },
    ],
  },
  {
    claim: "Recipe Management: 98.3% of reads served from Redis, 390 ms p95",
    viz: { type: "ring", value: 98.3, display: "98.3%", label: "cache hits", sub: "390 ms p95 latency" },
    detail: "MERN app with cache-aside caching and owner-scoped JWT access.",
    kinds: ["Live", "Source"],
    links: [
      {
        label: "Live app",
        href: "https://mern-recipe-info-manu-bharadwaj.vercel.app/",
      },
      {
        label: "Source code",
        href: "https://github.com/Manu577228/Fullstack-6-series-2-MERN-Recipe-App",
      },
    ],
  },
  {
    claim: "50 low-level design problems solved in Java and Python",
    viz: { type: "count", display: "50", label: "LLD problems", sub: "Java and Python" },
    detail: "Open source on GitHub, each one explained on YouTube.",
    kinds: ["Source"],
    links: [
      {
        label: "GitHub repo",
        href: "https://github.com/Manu577228/50-LLD-Problems-Solved",
      },
    ],
  },
  {
    claim: "10 high-level design problems on real-world systems",
    viz: { type: "count", display: "10", label: "HLD problems", sub: "Real-world systems" },
    detail: "Open source on GitHub, based on systems asked about in SDE interviews.",
    kinds: ["Source"],
    links: [
      {
        label: "GitHub repo",
        href: "https://github.com/Manu577228/Important-HLD-Problems",
      },
    ],
  },
  {
    claim: "197 algorithms open-sourced: 150 advanced and 47 extreme",
    viz: { type: "split", display: "197", label: "algorithms", parts: [{ label: "Advanced", value: 150 }, { label: "Extreme", value: 47 }] },
    detail: "Competitive programming and interview topics, with working code.",
    kinds: ["Source"],
    links: [
      {
        label: "GitHub repo",
        href: "https://github.com/Manu577228/CP-Core-Algorithms-150",
      },
    ],
  },
  {
    claim: "30 full-stack projects across React, Next.js, Angular, Spring Boot, Django, MERN and MEAN",
    viz: { type: "count", display: "30", label: "projects", sub: "Full-stack builds on GitHub" },
    detail:
      "Repositories are public on GitHub. The builds with live demos are listed under Projects.",
    kinds: ["Source"],
    links: [{ label: "GitHub profile", href: "https://github.com/Manu577228" }],
  },
  {
    claim: "Work history: Allstate India, TechChef's Software, Fidelitus Corp and Fractal Analytics",
    viz: { type: "split", display: "4", label: "companies", parts: [{ label: "Allstate India", value: 1 }, { label: "TechChef's Software", value: 1 }, { label: "Fidelitus Corp", value: 1 }, { label: "Fractal Analytics", value: 1 }] },
    detail: "The résumé has roles and dates. LinkedIn is the public profile.",
    kinds: ["Résumé", "Profile"],
    links: [
      { label: "Résumé", resume: true },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/manu-bharadwaj-3507a345/",
      },
    ],
  },
];

export const PERF = [
  {
    id: "es-load",
    system: "Expense Splitter",
    test: "Load test",
    setup: "50 virtual users on read endpoints, backend run locally.",
    metrics: [
      { label: "Requests", value: "41,127" },
      { label: "Failed", value: "0%" },
      { label: "p95 latency", value: "48 ms" },
      { label: "Throughput", value: "about 137 req/s" },
    ],
    p95: 48,
    href: "https://manu-bharadwaj-expense-splitter.vercel.app/",
    repo: "https://github.com/Manu577228/FullStack-21-Expense-Splitter-Fractal",
  },
  {
    id: "es-stress",
    system: "Expense Splitter",
    test: "Stress test",
    setup: "200 virtual users on the same read endpoints.",
    metrics: [
      { label: "Requests", value: "101,002" },
      { label: "Failed", value: "0%" },
      { label: "p95 latency", value: "427 ms" },
      { label: "Throughput", value: "about 280 req/s" },
    ],
    p95: 427,
    href: "https://manu-bharadwaj-expense-splitter.vercel.app/",
    repo: "https://github.com/Manu577228/FullStack-21-Expense-Splitter-Fractal",
  },
  {
    id: "recipe",
    system: "Recipe Management",
    test: "Load test",
    setup: "Redis cache-aside reads with owner-scoped JWT access.",
    metrics: [
      { label: "Reads from cache", value: "98.3%" },
      { label: "p95 latency", value: "390 ms" },
    ],
    p95: 390,
    href: "https://mern-recipe-info-manu-bharadwaj.vercel.app/",
    repo: "https://github.com/Manu577228/Fullstack-6-series-2-MERN-Recipe-App",
  },
  {
    id: "url",
    system: "URL Shortener",
    test: "Load test",
    setup: "Spring Boot API with stateless JWT auth and public redirects.",
    metrics: [
      { label: "Requests", value: "6,329" },
      { label: "Success", value: "99.95%" },
    ],
    p95: null,
    href: "https://url-shortener-frontend-by-manu.vercel.app/",
    repo: "https://github.com/Manu577228/FullStack-27-Bharadwaj.ly",
  },
];
