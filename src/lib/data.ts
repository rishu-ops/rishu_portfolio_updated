// Single source of truth for resume-driven copy.
// Values come from RISHU_CV.pdf — do not embellish.

export const profile = {
  name: "Rishu Rana",
  role: "Fullstack Developer",
  yearsLabel: "1.5+ Years",
  tagline:
    "Frontend-focused full-stack developer building scalable, high-performance web applications with React and Node.",
  about:
    "Frontend-focused full-stack developer with 1.5+ years of experience in React.js and Node.js, building scalable, high-performance web applications. Skilled in modern frontend architecture, performance optimization, responsive UI development, and backend API integration. Passionate about writing clean, maintainable code and delivering efficient business solutions.",
  location: "Chandigarh, India",
  email: "rishurana639@gmail.com",
  phone: "+91-6398301762",
  socials: {
    linkedin: "https://www.linkedin.com/in/rishu-rana-a00110282/",
    github: "https://github.com/rishu-ops",
    portfolio: "{{TODO: portfolio URL from CV link}}",
  },
};

export const stats: { label: string; value: number; suffix?: string }[] = [
  { label: "Years building", value: 1.5, suffix: "+" },
  { label: "Companies", value: 3 },
  { label: "Shipped projects", value: 4, suffix: "+" },
];

export const skillGroups: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript"] },
  { group: "Web", items: ["React.js", "Next.js", "Node.js", "Express.js"] },
  { group: "State", items: ["Redux", "Redux Toolkit", "Zustand"] },
  { group: "Databases", items: ["MongoDB", "PostgreSQL"] },
  { group: "CMS", items: ["Payload CMS"] },
  {
    group: "UI",
    items: ["Tailwind CSS", "Material-UI", "Shadcn", "Aceternity", "Bootstrap"],
  },
  { group: "Version Control", items: ["Git", "GitHub", "GitLab"] },
];

// Simple Icons slugs for brand logos shown next to each marquee item.
// Items not in this map render as text-only — leave them out rather than
// using a wrong icon (the React icon used three times for React/Flow/PDF
// looked redundant, so Flow + PDF + Zustand + Aceternity are text-only).
export const iconSlugs: Record<string, string> = {
  JavaScript: "javascript",
  TypeScript: "typescript",
  "React.js": "react",
  React: "react",
  "Next.js": "nextdotjs",
  "Node.js": "nodedotjs",
  "Express.js": "express",
  Express: "express",
  "Tailwind CSS": "tailwindcss",
  "Material-UI": "mui",
  Shadcn: "shadcnui",
  Bootstrap: "bootstrap",
  Redux: "redux",
  "Redux Toolkit": "redux",
  PostgreSQL: "postgresql",
  MongoDB: "mongodb",
  "Payload CMS": "payloadcms",
  Sequelize: "sequelize",
  "Socket.IO": "socketdotio",
  "Ant Design": "antdesign",
  Git: "git",
  GitHub: "github",
  GitLab: "gitlab",
};

// Flat list used for marquee strips
export const skillsMarqueeA = [
  "JavaScript",
  "TypeScript",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "Tailwind CSS",
  "Material-UI",
  "Shadcn",
  "Aceternity",
];

export const skillsMarqueeB = [
  "Redux Toolkit",
  "Zustand",
  "PostgreSQL",
  "MongoDB",
  "Payload CMS",
  "Sequelize",
  "Socket.IO",
  "React Flow",
  "React PDF",
  "Ant Design",
  "Git",
  "GitHub",
  "GitLab",
];

export type Experience = {
  id: string;
  company: string;
  role: string;
  location: string;
  mode: string;
  dates: string;
  bullets: string[];
  stack: string[];
};

export const experience: Experience[] = [
  {
    id: "lgs",
    company: "Lakhera Global Services",
    role: "Fullstack Developer",
    location: "Chandigarh",
    mode: "Onsite",
    dates: "Nov 2025 — Present",
    bullets: [
      "Built ZYVO CRM frontend from scratch using React and TypeScript, delivering CRM, HRM, Leads, Tasks, Assets, workflow automation, and other core business modules in under 5 months.",
      "Optimized application performance using lazy loading, code splitting, react-window, and memoization, reducing load time and improving scalability.",
      "Built the LGS Website end-to-end using Next.js, TypeScript, Tailwind CSS, Node.js, Express, PostgreSQL, and Sequelize, delivering a server-driven platform with an admin panel for page editing, navigation management, and content control.",
    ],
    stack: [
      "React.js",
      "TypeScript",
      "Ant Design",
      "React Flow",
      "React PDF",
      "Socket.IO",
      "Git",
    ],
  },
  {
    id: "rashi",
    company: "Rashi Technologies",
    role: "Frontend Developer",
    location: "New Delhi",
    mode: "Onsite",
    dates: "Nov 2024 — Nov 2025",
    bullets: [
      "Developed the complete web interface of meribhaktiapp.com from scratch using Next.js.",
      "Worked on backend workflows using Payload CMS.",
      "Integrated Razorpay payment gateway for transactions.",
      "Implemented user analytics and tracking using Google Analytics, Meta Pixel, Microsoft Clarity, and Google Ads.",
    ],
    stack: ["Next.js", "React", "Payload CMS", "Razorpay", "TypeScript", "Git"],
  },
  {
    id: "infotech",
    company: "Infotech Edge",
    role: "Backend Developer (Contract)",
    location: "Noida",
    mode: "Remote",
    dates: "May 2024 — Aug 2024",
    bullets: [
      "Developed role-based access control (RBAC) for Jobseeker, Recruiter, and Admin roles using Node.js.",
      "Completed unfinished backend APIs for job search and filtering, enabling dynamic query-based results across multiple filter parameters.",
    ],
    stack: ["React", "Node.js", "JavaScript", "MongoDB", "Git"],
  },
];

export type Project = {
  id: string;
  title: string;
  client: string;
  year: string;
  summary: string;
  bullets: string[];
  stack: string[];
  url?: string;
  image?: string;
};

export const projects: Project[] = [
  {
    id: "zyvo",
    title: "ZYVO CRM",
    client: "Lakhera Global Services",
    year: "2025 — Present",
    summary:
      "End-to-end CRM platform built from scratch, covering CRM, HRM, Leads, Tasks, Assets, and workflow automation modules.",
    bullets: [
      "Built the entire frontend from scratch in React + TypeScript, delivering core business modules in under five months.",
      "Improved scalability and load time through lazy loading, code splitting, react-window virtualization, and memoization.",
      "Real-time updates and collaborative flows powered by Socket.IO; complex workflow logic visualised with React Flow.",
    ],
    stack: ["React", "TypeScript", "Ant Design", "React Flow", "Socket.IO", "React PDF"],
    url: "https://www.zyvolabs.com/",
  },
  {
    id: "lgs-website",
    title: "LGS Website",
    client: "Lakhera Global Services",
    year: "2025",
    summary:
      "Server-driven marketing site with an admin panel for page editing, navigation management, and content control.",
    bullets: [
      "Built end-to-end with Next.js, TypeScript, and Tailwind CSS on a Node + Express + PostgreSQL stack via Sequelize.",
      "Custom CMS-style admin panel powering live page edits and navigation without code changes.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Sequelize"],
    url: "https://lakheraglobalservices.com/",
  },
  {
    id: "meribhakti",
    title: "meribhaktiapp.com",
    client: "Rashi Technologies",
    year: "2024 — 2025",
    summary:
      "Devotional content platform with payments, analytics, and CMS-driven workflows.",
    bullets: [
      "Built the complete web interface from scratch in Next.js.",
      "Integrated Razorpay for transactions and Payload CMS for backend workflows.",
      "Wired up Google Analytics, Meta Pixel, Microsoft Clarity, and Google Ads for full-funnel measurement.",
    ],
    stack: ["Next.js", "React", "Payload CMS", "Razorpay", "TypeScript"],
    url: "https://meribhaktiapp.com",
  },
  {
    id: "infotech-jobs",
    title: "Jobseeker Platform",
    client: "Infotech Edge",
    year: "2024",
    summary:
      "Role-based job board with separate experiences for Jobseekers, Recruiters, and Admins.",
    bullets: [
      "Developed RBAC for Jobseeker, Recruiter, and Admin roles in Node.js.",
      "Completed backend APIs for job search and filtering with dynamic query-based results across multiple parameters.",
    ],
    stack: ["React", "Node.js", "MongoDB", "Express"],
  },
];

export type Education = {
  id: string;
  qualification: string;
  institution: string;
  dates: string;
  grade: string;
};

export const education: Education[] = [
  {
    id: "bca",
    qualification: "BCA",
    institution: "Uttaranchal University",
    dates: "2024 — 2026",
    grade: "CGPA 8.50",
  },
  {
    id: "senior-sec",
    qualification: "Senior Secondary",
    institution: "Gyan Bharti Public School",
    dates: "2022 — 2023",
    grade: "83%",
  },
];

export const navLinks: { label: string; href: string }[] = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
