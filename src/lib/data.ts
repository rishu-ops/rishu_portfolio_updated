// Single source of truth for resume-driven copy.
// Values come from RISHU_CV.pdf — do not embellish.

export const profile = {
  name: "Rishu Rana",
  role: "Fullstack Developer",
  yearsLabel: "2 Years",
  tagline:
    "Frontend-focused full-stack developer with 2 years of experience building scalable, high-performance web applications with React, Node, and AI feature integration.",
  about:
    "Frontend-focused Full Stack Developer with 2 years of experience building web applications using React.js, Node.js, JavaScript, and REST APIs. Skilled in frontend development, responsive design, performance optimization, and AI feature integration. Strong understanding of clean code, reusable components, and backend integration. Focused on delivering reliable, scalable, and user-friendly applications.",
  location: "India",
  email: "rishurana639@gmail.com",
  phone: "+91-6398301762",
  socials: {
    linkedin: "https://www.linkedin.com/in/rishu-rana-a00110282/",
    github: "https://github.com/rishu-ops",
    portfolio: "{{TODO: portfolio URL from CV link}}",
  },
};

export const stats: { label: string; value: number; suffix?: string }[] = [
  { label: "Years building", value: 2, suffix: "+" },
  { label: "Companies", value: 3 },
  { label: "Shipped projects", value: 4, suffix: "+" },
];

export const skillGroups: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["JavaScript", "TypeScript"] },
  { group: "Frontend", items: ["React.js", "Next.js", "React Native"] },
  { group: "Backend", items: ["Node.js", "Express.js"] },
  { group: "State Management", items: ["Redux", "Redux Toolkit", "Zustand", "React Query"] },
  { group: "Databases", items: ["MSSQL", "PostgreSQL", "MongoDB"] },
  { group: "AI & Tools", items: ["OpenAI API", "Claude API", "Cursor", "Prompt Engineering"] },
  { group: "Real-Time & CMS", items: ["Socket.IO", "Payload CMS"] },
  {
    group: "UI & Styling",
    items: ["Tailwind CSS", "Material-UI", "Shadcn", "Ant Design", "Bootstrap"],
  },
];

// Simple Icons slugs for brand logos shown next to each marquee item.
export const iconSlugs: Record<string, string> = {
  JavaScript: "javascript",
  TypeScript: "typescript",
  "React.js": "react",
  React: "react",
  "Next.js": "nextdotjs",
  "React Native": "react",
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
  "React Native",
  "Node.js",
  "Express.js",
  "Tailwind CSS",
  "Material-UI",
  "Shadcn",
];

export const skillsMarqueeB = [
  "Redux Toolkit",
  "Zustand",
  "React Query",
  "OpenAI API",
  "MSSQL",
  "PostgreSQL",
  "MongoDB",
  "Socket.IO",
  "Ant Design",
  "Git",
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
  logo?: string;
  companyUrl?: string;
};

export const experience: Experience[] = [
  {
    id: "lgs",
    company: "Lakhera Global Services",
    role: "Frontend Developer",
    location: "Chandigarh",
    mode: "Onsite",
    dates: "Nov 2025 — June 2026",
    logo: "/logo-lgs.png",
    companyUrl: "https://www.linkedin.com/company/lakheraglobalservices/posts/?feedView=all",
    bullets: [
      "Built core modules including CRM, HRM, Leads, Tasks, Assets, and Workflow Automation for internal CRM (Zyvo) in under 6 months.",
      "Optimized performance using lazy loading, code splitting, and React Window, reducing initial load time by ~40% and enabling smooth rendering of 10,000+ row tables.",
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
    role: "Full Stack Developer",
    location: "New Delhi",
    mode: "Onsite",
    dates: "Nov 2024 — Nov 2025",
    logo: "/logo-meribhakti.png",
    companyUrl: "https://www.linkedin.com/company/rashitechnologies/",
    bullets: [
      "Developed the complete web interface of meribhaktiapp.com from scratch using Next.js.",
      "Integrated payment gateway using Razorpay for transactions for 1,000+ users.",
      "Implemented user analytics and tracking using Google Analytics, Meta Pixel, Microsoft Clarity, and Google Ads.",
    ],
    stack: ["React.js", "Node.js", "JavaScript", "MongoDB", "Git"],
  },
  {
    id: "infotech",
    company: "Infotech Edge",
    role: "Full Stack Developer",
    location: "Noida",
    mode: "Contract",
    dates: "May 2024 — Aug 2024",
    logo: "/logo-infotech.png",
    companyUrl: "https://www.linkedin.com/company/infotech-edge-pvt-ltd/posts/?feedView=all",
    bullets: [
      "Implemented RBAC on SeeJob for 3 user roles, securing 15+ API endpoints with Node.js and JWT.",
      "Developed APIs for job search and filtering, enabling dynamic query-based results for job seekers across multiple filter parameters.",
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
    url: "https://play.google.com/store/apps/details?id=com.rashitechnologies.meribhakti&pcampaignid=web_share",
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
