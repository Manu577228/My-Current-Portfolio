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
    "Full-stack engineer building with React, Spring Boot and Django. Solves competitive programming for fun and teaches it on YouTube.",

  openTo: "Open to software engineer roles",

  email: "",
  linkedin: "",
  github: "https://github.com/Manu577228",
  youtube: "https://www.youtube.com/@code-with-Bharadwaj",
  leetcode: "https://leetcode.com/u/mbbn/",
  location: "",
};

export const EXPERIENCE = [
  {
    org: "Fractal Analytics",
    role: "Full-stack Intern",
    when: "Jul – Oct 2025",
    link: "",
    points: [
      "Built Expense Splitter, a live group expense platform on Django REST Framework, React and PostgreSQL (Neon).",
      "Secured it with JWT authentication and role-based access control (RBAC).",
    ],
  },
  {
    org: "code-with-Bharadwaj (YouTube)",
    role: "Creator and educator",
    when: "",
    link: "https://www.youtube.com/@code-with-Bharadwaj",
    points: [
      "Teaches DSA, competitive programming, programming languages and full-stack projects to 3.3K subscribers across around 2K videos.",
      "Open-sourced 150 competitive-programming algorithms and 50 low-level-design problems solved in Java and Python.",
    ],
  },
];

export const EDUCATION = [];
export const CERTIFICATIONS = [];

export const SKILLS = [
  { group: "Languages", items: ["Java", "Python", "TypeScript", "JavaScript"] },
  { group: "Frontend", items: ["React", "Angular", "Next.js"] },
  {
    group: "Backend",
    items: ["Spring Boot", "Django REST", "Node.js", "Express"],
  },
  {
    group: "Data & infra",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Kafka", "Docker", "k6"],
  },
  {
    group: "AI & ML",
    items: ["AI/ML (interest)", "AI-assisted development"],
  },
];

export const FEATURED = [
  {
    title: "URL Shortener Service",
    pitch:
      "Production-style shortener with JWT auth, containerised with Docker and load-tested with k6.",
    stack: ["React", "Spring Boot", "PostgreSQL", "JWT", "Docker", "k6"],
  },
  {
    title: "Expense Splitter",
    link: "https://manu-bharadwaj-expense-splitter.vercel.app/",
    pitch:
      "Live group expense platform built as a full-stack intern at Fractal Analytics, with JWT auth and RBAC.",
    stack: ["React", "Django REST", "PostgreSQL", "JWT", "RBAC"],
  },
];

export const WHY = [
  {
    title: "Ships full-stack",
    text: "React frontends on Spring Boot and Django backends.",
  },
  {
    title: "Production habits",
    text: "JWT auth, RBAC, Docker and k6 load testing.",
  },
  {
    title: "Strong problem solving",
    text: "LeetCode Best Global Rank 41, and teaches DSA on YouTube.",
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
  "URL Shortener Service": ["React", "Spring Boot", "MySQL"],
  "Inshorts Clone": ["React", "Node.js", "Express", "MongoDB"],
  "Google Docs Clone": ["React", "Node.js", "Express", "MongoDB", "Socket.IO"],
  "Expense Splitter": ["React", "Django", "SQLite"],
  "Mr Authy": ["React", "Spring Boot", "MySQL"],
  "Bharadwaj AI Chatbot": ["React", "Django-Stack", "SQLite"],
  "Cricket Info": ["Angular", "Spring Boot", "MySQL"],
  "Student Details App": ["React", "Spring Boot", "MySQL"],
  "Recipe Management": ["React", "Node.js", "Express", "MongoDB"],
  "Next.js CRUD Notes": ["Next.js", "MongoDB"],
  "MEAN Task Management": ["Angular", "Node.js", "Express", "MongoDB"],
  "E-Shop": ["React", "Sanity.io", "Content Lake"],
};
