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

const logotext = "Manu Bharadwaj";

const meta = {
  title: "Manu Bharadwaj | Software Engineer",
  description:
    "Software engineer who builds scalable systems, makes DSA videos on YouTube, and writes books on the side. Reasonably well-behaved in production.",
};

const introdata = {
  title: "Decode Me If You Can",
  animated: {
    first: "Software Engineer",
    second: "System Design Enthusiast",
    third: "Full-Stack Architect",
    fourth: "Problem Solver",
    fifth: "Competitive Programmer",
    sixth: "Tech Content Creator",
  },
  description:
    "Every team has the same fight: the frontend blames the API, the API blames the frontend. I am the engineer who reads the network tab, finds the real culprit, and fixes it before the meeting ends. " +
    "React and Angular on the front, Spring Boot and Django behind them. I like products that load before you finish blinking, and I like standups where nobody says “works on my machine.” " +
    "Years of DSA taught me two things: how to spot the sneaky nested loop that makes a page crawl, and when a clever algorithm is just a bug waiting for its on-call shift. " +
    "I design for the traffic you will really get, not the traffic you posted about on LinkedIn. Most days, your scaling plan needs one index, not a Kafka cluster. " +
    "With databases, I keep things clean until it hurts and fast until it matters. If a query is slow, my first question is “where is the index?” and the second is “who dropped it?”",
  your_img_url: "https://i.postimg.cc/KYGDcTCQ/Manu.png",
};

const dataabout = {
  title: "About Me",
  aboutme:
    "I’m a software engineer who likes systems that scale and APIs that stay fast under heavy traffic. Authentication should keep the wrong people out and the right ones in. I care about backend performance and resilient code. I ship software that survives contact with real users, the most creative test suite ever built.\n\n" +
    "I also make videos. My YouTube channel covers DSA, competitive programming, programming languages, and full-stack projects. It turns out that explaining recursion is the best way to understand recursion.\n\n" +
    "Away from the keyboard, I read books and sing, usually not at the same time. The fuel is sapota and apple milkshakes, in rotation.\n\n" +
    "The short version: I write code, create content, and have stories waiting to become books. I will happily explain the code, and someday, the books too.",
};

const worktimeline = [
  { jobtitle: "FullStack Intern", where: "Fractal Analytics" },
  { jobtitle: "Software Engineer", where: "Allstate India" },
  { jobtitle: "React FullStack Developer", where: "TechChef Software" },
  { jobtitle: "FrontEnd Developer", where: "Fidelitus Corp" },
];

const skills = [
  { name: "HTML and CSS" },
  { name: "Java" },
  { name: "Python" },
  { name: "JavaScript" },
  { name: "TypeScript" },
  { name: "DSA and System Design" },
  { name: "React" },
  { name: "Angular" },
  { name: "Next.js" },
  { name: "Django" },
  { name: "FastAPI" },
  { name: "Node.js and Express.js" },
  { name: "Spring Boot" },
  { name: "Jenkins" },
  { name: "AWS EC2" },
  { name: "GitHub" },
  { name: "MySQL" },
  { name: "MS SQL" },
  { name: "MongoDB" },
  { name: "Apache Kafka" },
];

const dataportfolio = [
  {
    title: "AgentEscrow",
    img: "https://raw.githubusercontent.com/Manu577228/AgentEscrow/main/docs/assets/agentescrow-demo-preview.svg",
    description: "Stellar Soroban escrow for AI-agent deliverables: SHA-256 proof-based settlement, deadline refunds, live Testnet RPC evidence and an Ollama artifact demonstration. 14 contract and 20 SDK tests passed.",
    link: "https://github.com/Manu577228/AgentEscrow",
    demo: "https://vimeo.com/1256453498?share=copy&fl=sv&fe=ci",
    live: "https://web-manu-bharadwajs-projects.vercel.app/",
    stack: ["Rust", "Soroban", "Stellar", "Next.js", "FastAPI", "Ollama"],
  },
  {
    title: "URL Shortener Service",
    img: "/project-images/url-shortener.png",
    description:
      "Long links in, short links out. Built with React, MySQL, and Spring Boot, with secure redirection, carefully indexed data, and a backend ready for production.",
    link: "https://github.com/Manu577228/FullStack-27-Bharadwaj.ly",
  },
  {
    title: "Inshorts Clone",
    img: "/project-images/inshorts-clone.png",
    description:
      "The news, minus the scrolling. A real-time platform on the MERN stack with scalable REST APIs.",
    link: "https://github.com/Manu577228/FullStack-19-series-2-MERN-Inshorts-Clone",
  },
  {
    title: "Google Docs Clone",
    img: "/project-images/google-docs-clone.png",
    description:
      "Several people, one document, no overwritten work. Built with MERN and Socket.IO, with live syncing.",
    link: "https://github.com/Manu577228/FullStack-13-series-2-MERN-Google-Docs-Clone",
  },
  {
    title: "Expense Splitter",
    img: "/project-images/expense-splitter.png",
    description:
      "Works out who owes whom before it gets awkward. Built with React and Django.",
    link: "https://github.com/Manu577228/FullStack-21-Expense-Splitter-Fractal",
  },
  {
    title: "Mr Authy",
    img: "/project-images/mr-authy.png",
    description:
      "A password alone is not a lock. Stateless JWT login with OTP-based password recovery, built with React, Spring Boot, and MySQL.",
    link: "https://github.com/Manu577228/FullStack-25-MrAuthy",
  },
  {
    title: "Bharadwaj AI Chatbot",
    img: "/project-images/bharadwaj-ai-chatbot.png",
    description:
      "A conversational AI with scalable backend logic and better manners than most comment sections.",
    link: "https://github.com/Manu577228/FullStack-22-BharadwajAI-ChatBot",
  },
  {
    title: "Cricket Info",
    img: "/project-images/cricket-info.png",
    description:
      "Everything you wanted to know about cricket, served by Angular 17 and Spring Boot.",
    link: "https://github.com/Manu577228/Fullstack-16-series-2-SpringBoot-Angular17-Bharadwaj-Cricket-Info",
  },
  {
    title: "Student Details App",
    img: "/project-images/student-details-app.png",
    description:
      "CRUD done properly: create, read, update, delete, repeat. Built with React and Spring Boot, with secure database integration.",
    link: "https://github.com/Manu577228/Fullstack-5-series-2-React-SpringBoot-Student-Details-App",
  },
  {
    title: "Recipe Management",
    img: "/project-images/recipe-management.png",
    description:
      "A MERN-stack content platform for recipes, so the good ones stop living in screenshots.",
    link: "https://github.com/Manu577228/Fullstack-6-series-2-MERN-Recipe-App",
  },
  {
    title: "Next.js CRUD Notes",
    img: "/project-images/nextjs-crud-notes.png",
    description:
      "Notes that save, load, and stay out of your way. Built with Next.js and MongoDB, and optimized for speed.",
    link: "https://github.com/Manu577228/FullStack-8-series-2-Next-JS-Mongo-DB-CRUD-App",
  },
  {
    title: "MEAN Task Management",
    img: "/project-images/mean-task-management.png",
    description:
      "A structured workflow app that keeps your to-do list honest. Built with MongoDB, Express, Angular, and Node.js.",
    link: "https://github.com/Manu577228/FullStack-10-series-2-MEAN-Task-Management-App",
  },
  {
    title: "E-Shop",
    img: "/project-images/e-shop.png",
    description:
      "A scalable store that takes real payments. Built with React, Sanity, and Stripe.",
    link: "https://github.com/Manu577228/Fullstack-4-series-2-ECommerce-App",
  },
];

const contactConfig = {
  YOUR_EMAIL: "bnmanubharadwaj@gmail.com",
  description:
    "Got a question, an idea, or just want to say hello? Send it over. I’m all ears, and the inbox is open.",
  YOUR_SERVICE_ID: "service_d7p6axm",
  YOUR_TEMPLATE_ID: "template_ybm4zmx",
  YOUR_PUBLIC_KEY: "qxpxSYCj0DG7kgD06",
};

const socialprofils = {
  github: "https://github.com/Manu577228/",
  linkedin: "https://www.linkedin.com/in/manu-bharadwaj-3507a345/",
  youtube: "https://www.youtube.com/@code-with-Bharadwaj",
};

export {
  meta,
  dataabout,
  dataportfolio,
  worktimeline,
  skills,
  introdata,
  contactConfig,
  socialprofils,
  logotext,
};
