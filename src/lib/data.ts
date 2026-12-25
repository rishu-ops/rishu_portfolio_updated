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
  location: "Kotdwar, Uttarakhand", // hometown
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
  { label: "Shipped projects", value: 8 },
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
    dates: "Nov 2025 — Present",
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
  /** Empty = shows a marked placeholder. */
  year: string;
  summary: string;
  bullets: string[];
  /** Empty = shows a marked "add tech stack" placeholder. */
  stack: string[];
  url?: string;
  /** Label for the live link, e.g. "Live site", "Google Play". */
  urlLabel?: string;
  /** Second link (GitHub repo, web app, etc.). */
  secondaryUrl?: string;
  secondaryLabel?: string;
  /** Preview image in /public (e.g. "/work/zyvo.webp", 1600×1000). Empty = marked placeholder. */
  image?: string;
  /** Extra screenshots. With 2+ images the preview becomes an auto-playing carousel. */
  images?: string[];
  /** Show on the home page "Recent work" timeline. Everything appears on /projects. */
  featured?: boolean;

  // ── Case study page (/work/[id]). Leave empty to show a marked placeholder. ──
  /** Your role, e.g. "Frontend Developer". */
  role?: string;
  /** Who you worked with, e.g. "1 PM, 2 backend devs, 1 designer". */
  team?: string;
  /** The problem the project solved (1–2 short paragraphs). */
  problem?: string[];
  /** How you approached it: key decisions, steps or trade-offs. */
  approach?: string[];
  /** Headline results. Only real numbers. */
  outcomes?: { value: string; label: string }[];
  /** What happened after launch / what you learned. */
  results?: string[];
};

export const projects: Project[] = [
  {
    // Facts from the GitHub README + package files (rishu-ops/job-bot).
    id: "job-radar",
    // Case study facts from the GitHub README.
    outcomes: [{ value: "3×", label: "a day, job boards and LinkedIn are scanned for matches" }],
    image: "/work/job-radar.webp", // dashboard screenshot
    images: [
      "/work/job-radar.webp",
      "/work/job-radar-jobs.webp",
      "/work/job-radar-profile.webp",
      "/work/job-radar-email.webp",
    ],
    title: "Job Radar",
    client: "Personal project",
    year: "2026", // GitHub repo created Oct 2026
    featured: true,
    summary:
      "A personal job-hunting bot with a web dashboard: it scans job boards and LinkedIn hiring posts, scores every role against your profile and pushes the best matches to your phone.",
    bullets: [
      "Users sign in with Google and get their own profile and alerts.",
      "A Python worker runs three times a day, searching several job boards and LinkedIn hiring posts.",
      "Each job is scored against each user's profile, suspicious listings are flagged, and matches are sent as push notifications.",
      "Web dashboard built with Next.js, backed by PostgreSQL through Prisma.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Python", "PostgreSQL", "Prisma", "Claude API", "Tailwind CSS"],
    url: "https://job-radar-pink-six.vercel.app/",
    urlLabel: "Live app",
    secondaryUrl: "https://github.com/rishu-ops/job-bot",
    secondaryLabel: "GitHub",
    role: "Solo developer (design, frontend and backend)", // DRAFT: review
    problem: [
      "Job hunting means checking the same job boards and LinkedIn posts every day, and most listings aren't a real fit. Low-quality or suspicious posts waste even more time."
    ], // DRAFT: review
    approach: [
      "A Python worker does the heavy lifting. It runs three times a day, pulls listings from several job boards and LinkedIn hiring posts, and scores each one against the user's profile.",
      "Scoring and suspicious-listing checks happen before anything reaches the user, so only relevant roles turn into notifications.",
      "The dashboard is a Next.js app with Google sign-in and per-user profiles and alerts, backed by PostgreSQL through Prisma. Matches are pushed to the phone with ntfy."
    ], // DRAFT: review
    results: [
      "Job Radar is live on Vercel, and the full source is public on GitHub.",
      "A daily manual routine became a short list of matches that arrives on its own."
    ], // DRAFT: review
  },
  {
    // Facts from growvo.ai. Your role/contributions are not on the site.
    id: "growvo",
    image: "/work/growvo.webp", // live screenshot of the site
    // In-app screenshots: account email blurred.
    images: ["/work/growvo.webp", "/work/growvo-home.webp", "/work/growvo-tasks.webp", "/work/growvo-social.webp"],
    title: "Growvo.AI",
    client: "Lakhera Global Services",
    summary:
      "An AI workspace for SEO research, AI content creation, draft approvals, multi-channel publishing and growth reporting, built for creators, marketing teams and agencies.",
    url: "https://growvo.ai/",
    year: "2025 — 2026", // DRAFT: review
    role: "Frontend Developer", // DRAFT: review
    stack: [
      "Next.js",
      "React"
    ], // DRAFT: review
    bullets: [
      "Workspace dashboard tracking reach, published and scheduled posts, AI credits and workspace readiness.",
      "Daily growth tasks with Growvo suggestions, refreshed every day.",
      "Social Growth Agent that turns a topic, blog idea or keyword into channel-ready posts.",
      "Creation tools for blogs, ad copy, repurposing, AI images, carousels, infographics and video."
    ], // DRAFT: review
    problem: [
      "Creators, marketing teams and agencies juggle separate tools for SEO research, writing, approvals and posting to each network, and lose track of what actually got published."
    ], // DRAFT: review
    approach: [
      "Organised the product around one loop: research, create, review, publish and report, so each tool feeds the next step.",
      "Built the interface from reusable patterns, so new generators (carousels, infographics, video) slot into the same flow.",
      "Kept the workspace honest: activity, failed runs and AI credits are always visible, so teams know what ran and what didn't."
    ], // DRAFT: review
    results: [
      "Growvo.AI is live with a free plan and self-serve sign-up, plus six free tools that work without an account.",
      "Publishing covers eight social networks or a website, with delivery confirmation for every post."
    ], // DRAFT: review
    outcomes: [
      {
        "value": "8",
        "label": "social networks supported for publishing"
      },
      {
        "value": "6",
        "label": "free tools, no sign-up needed"
      },
      {
        "value": "50",
        "label": "AI credits included on the free plan"
      }
    ], // DRAFT: review
  },
  {
    id: "zyvo",
    // Case study facts from the CV (LGS role).
    role: "Frontend Developer",
    outcomes: [
      { value: "~40%", label: "faster initial load" },
      { value: "10,000+", label: "row tables rendering smoothly" },
      { value: "< 6 mo", label: "to ship the core modules" },
    ],
    image: "/work/zyvo.webp", // live screenshot of the site
    images: ["/work/zyvo.webp", "/work/zyvo-home.webp", "/work/zyvo-attendance.webp", "/work/zyvo-daily-report.webp"],
    title: "ZYVO CRM",
    client: "Lakhera Global Services",
    year: "2025 — Present",
    featured: true,
    summary:
      "End-to-end CRM platform built from scratch, covering CRM, HRM, Leads, Tasks, Assets, and workflow automation modules.",
    bullets: [
      "Built the entire frontend from scratch in React + TypeScript, delivering core business modules in under six months.",
      "Improved scalability and load time through lazy loading, code splitting, react-window virtualization, and memoization.",
      "Real-time updates and collaborative flows powered by Socket.IO; complex workflow logic visualised with React Flow.",
    ],
    stack: ["React", "TypeScript", "Ant Design", "React Flow", "Socket.IO", "React PDF"],
    url: "https://zyvolabs.com/",
    problem: [
      "LGS needed one internal system for sales, HR and day-to-day operations, and it had to stay fast as the data grew into thousands of records."
    ], // DRAFT: review
    approach: [
      "Started with the modules the business used every day: CRM, HRM, leads, tasks, assets and workflow automation.",
      "Kept big views fast with lazy loading, code splitting, memoisation and react-window virtualisation, so 10,000+ row tables scroll smoothly.",
      "Used Socket.IO for real-time updates and React Flow to make complex workflow logic visual and editable."
    ], // DRAFT: review
    results: [
      "The core modules shipped in under six months.",
      "Initial load time dropped by about 40%, and the platform now also covers attendance, daily reports, projects and inventory."
    ], // DRAFT: review
  },
  {
    // Facts from erp.zyvolabs.com. Your role/contributions are not on the site.
    id: "zyvo-erp",
    featured: true,
    title: "ZYVO ERP",
    image: "/work/zyvo-erp.webp", // live screenshot of the site
    // In-app screenshots: university name, student details and amounts are blurred.
    images: ["/work/zyvo-erp.webp", "/work/zyvo-erp-home.webp", "/work/zyvo-erp-instalments.webp"],
    summary:
      "A university ERP that brings admissions, fees and accounts, dispatch and support together in one place.",
    url: "https://erp.zyvolabs.com/welcome",
    client: "Lakhera Global Services", // DRAFT: review
    year: "2025 — 2026", // DRAFT: review
    role: "Frontend Developer", // DRAFT: review
    stack: [
      "React",
      "Vite"
    ], // DRAFT: review
    bullets: [
      "Home dashboard with live counts for new students, pending registrations, eligibility and roll numbers.",
      "Accounts module with fee dues, instalment approvals and a mismatch tracker to fix and resend payments.",
      "Operations tools for student records, batch-wise Excel exports and bonafide letters.",
      "Alerts that surface what needs attention, with Excel and PDF export on every list."
    ], // DRAFT: review
    problem: [
      "Universities run admissions, fee collection, document dispatch and student support across separate registers and spreadsheets, which makes mismatches and pending work hard to spot."
    ], // DRAFT: review
    approach: [
      "Grouped the product the way a university office works: operations, accounts, dispatch, support and automations.",
      "Gave every list search, batch filters and one-click Excel and PDF export, because staff live in spreadsheets.",
      "Made dashboards lead with what needs action (pending, mismatched, not eligible) rather than vanity totals."
    ], // DRAFT: review
    results: [
      "ZYVO ERP is live for universities, with a public product site and sign-in for each institution.",
      "Staff can find and fix fee mismatches from one screen instead of reconciling records by hand."
    ], // DRAFT: review
    outcomes: [
      {
        "value": "4",
        "label": "core areas: admissions, fees, dispatch and support"
      },
      {
        "value": "2",
        "label": "export formats on every list: Excel and PDF"
      }
    ], // DRAFT: review
  },
  {
    // Facts from learn.zyvolabs.com (footer: "© 2026 lgs"). Your role/contributions are not on the site.
    id: "zyvo-learn",
    title: "ZYVO Learn",
    client: "Lakhera Global Services",
    year: "2026", // from the site footer; PLACEHOLDER: confirm
    image: "/work/zyvo-learn.webp", // live screenshot of the site
    summary:
      "A learning platform for universities, schools and companies: courses, live classes, assessments and certificates, with progress tracking for every learner, team and programme, in English and Hindi.",
    url: "https://learn.zyvolabs.com/en",
    role: "Frontend Developer", // DRAFT: review
    stack: [
      "Next.js",
      "React"
    ], // DRAFT: review
    bullets: [
      "Courses, live classes, assessments and certificates in one platform.",
      "Progress views for every learner, team and programme.",
      "Tailored entry points for universities, schools and companies, with institution sign-in.",
      "Full English and Hindi interface."
    ], // DRAFT: review
    problem: [
      "Organisations run training across scattered tools: one for courses, another for live classes, spreadsheets for assessments and certificates, and no clear view of who is actually progressing."
    ], // DRAFT: review
    approach: [
      "Designed one platform for three audiences, so the same features adapt to universities, schools and companies.",
      "Built the interface bilingual from the start, with English and Hindi switchable on every page.",
      "Put progress first: groups, teams, reports and dashboards are core features, not an afterthought."
    ], // DRAFT: review
    results: [
      "ZYVO Learn is live with a public site, pricing and institution sign-in."
    ], // DRAFT: review
    outcomes: [
      {
        "value": "3",
        "label": "audiences: universities, schools and companies"
      },
      {
        "value": "2",
        "label": "languages: English and Hindi"
      }
    ], // DRAFT: review
  },
  {
    // Facts from lgscapitalgroup.com. Your role/contributions are not on the site.
    id: "lgs-capital",
    image: "/work/lgs-capital.webp", // live screenshot of the site
    images: ["/work/lgs-capital.webp", "/work/lgs-capital-about.webp", "/work/lgs-capital-global.webp", "/work/lgs-capital-insight.webp"],
    title: "LGS Capital",
    client: "Lakhera Global Services",
    summary:
      "Website for an investment banking advisory firm covering M&A, fundraising, investor sourcing and private wealth, with a mandates register and deal insights.",
    url: "https://lgscapitalgroup.com/",
    year: "2025 — 2026", // DRAFT: review
    role: "Frontend Developer", // DRAFT: review
    stack: [
      "Next.js",
      "React",
      "Lenis"
    ], // DRAFT: review
    bullets: [
      "Service pages for M&A, fundraising, investor sourcing, HNI wealth and investment outside India.",
      "A mandates register showing sample deals by sector.",
      "Insights articles with a table of contents, reading time and share options.",
      "Consent-first analytics with a clear accept or reject choice."
    ], // DRAFT: review
    problem: [
      "An independent advisory firm needed a credible site that explains complex services to founders, investors and HNI clients without overwhelming them."
    ], // DRAFT: review
    approach: [
      "Chose a calm, editorial look with serif headlines and plenty of white space to match a discreet advisory brand.",
      "Structured every page around the reader's question: what the service is, who it's for, and how to start a conversation.",
      "Added smooth scrolling and consent-first analytics, so tracking only starts after a visitor agrees."
    ], // DRAFT: review
    results: [
      "LGS Capital is live with its services, mandates and a regularly updated insights section."
    ], // DRAFT: review
    outcomes: [
      {
        "value": "4",
        "label": "advisory services: M&A, fundraising, investor sourcing, HNI wealth"
      }
    ], // DRAFT: review
  },
  {
    // Facts from codenestworld.com. Your role/contributions are not on the site.
    id: "codenest",
    image: "/work/codenest.webp", // live screenshot of the site
    images: ["/work/codenest.webp", "/work/codenest-about.webp", "/work/codenest-industries.webp", "/work/codenest-blog.webp"],
    title: "CodeNest",
    client: "CodeNest Technologies",
    summary:
      "Company website for a Mohali-based software development studio, with service pages, a work portfolio, blog, FAQ and a request-a-quote form.",
    url: "https://codenestworld.com/",
    year: "2026", // DRAFT: review
    role: "Frontend Developer", // DRAFT: review
    stack: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Lenis"
    ], // DRAFT: review
    bullets: [
      "Bold dark home page with an animated tech-stack hero.",
      "Pages for services, industries, portfolio, blog and contact.",
      "Request-a-quote flow and a light/dark theme toggle.",
      "Blog with a featured-article slider and search."
    ], // DRAFT: review
    problem: [
      "A growing software studio needed a website that clearly shows what it does, the industries it serves and its past work, and turns visitors into quote requests."
    ], // DRAFT: review
    approach: [
      "Led with a strong dark theme and one clear call to action: request a quote.",
      "Built pages from shared sections, so services, industries and portfolio entries stay consistent.",
      "Used Lenis for smooth scrolling and kept animations light so the site stays fast."
    ], // DRAFT: review
    results: [
      "The site is live and showcases client work including Zyvo, Growvo.AI and Lakhera Global Services."
    ], // DRAFT: review
    outcomes: [
      {
        "value": "9",
        "label": "service areas presented"
      },
      {
        "value": "8",
        "label": "industries covered"
      }
    ], // DRAFT: review
  },
  {
    id: "lgs-website",
    // Case study facts from the CV: "Built the LGS Website end-to-end".
    role: "Full-stack developer (end-to-end build)",
    title: "LGS Website",
    client: "Lakhera Global Services",
    year: "2025",
    featured: true,
    image: "/work/lgs-website.webp",
    images: ["/work/lgs-website.webp", "/work/lgs-website-industries.webp", "/work/lgs-website-why.webp", "/work/lgs-website-insight.webp"],
    summary:
      "Server-driven marketing site with an admin panel for page editing, navigation management, and content control.",
    bullets: [
      "Built end-to-end with Next.js, TypeScript, and Tailwind CSS on a Node + Express + PostgreSQL stack via Sequelize.",
      "Custom CMS-style admin panel powering live page edits and navigation without code changes.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Sequelize"],
    url: "https://lakheraglobalservices.com/",
    problem: [
      "Lakhera Global Services works across eight industries and needed one site that explains each of them, which the team could keep up to date without code changes."
    ], // DRAFT: review
    approach: [
      "Built it server-driven: pages, navigation and content come from the database, not hard-coded files.",
      "Added an admin panel so the team can edit pages and menus without a developer.",
      "Next.js and Tailwind CSS up front, with Node, Express and PostgreSQL (via Sequelize) behind it."
    ], // DRAFT: review
    results: [
      "The site is live with industry pages, insights and a blog, all editable from the admin panel."
    ], // DRAFT: review
    outcomes: [
      {
        "value": "8",
        "label": "industry verticals, each with its own page"
      }
    ], // DRAFT: review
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

export const navLinks: { label: string; href: string; id: string }[] = [
  { label: "Home", href: "/", id: "home" },
  { label: "Projects", href: "/projects", id: "projects" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

// Rotating "Recently:" line in the hero.
// Every number comes from the CV bullets or the Job Radar README, nothing new.
export const highlights: { value: string; label: string }[] = [
  { value: "3×", label: "a day, Job Radar scans job boards and LinkedIn for matching roles" },
  { value: "~40%", label: "faster initial load on ZYVO CRM" },
  { value: "10,000+", label: "row tables rendering smoothly" },
  { value: "1,000+", label: "users paying through Razorpay" },
  { value: "15+", label: "API endpoints secured with RBAC" },
];

// Contact "letter". DRAFT written from your About text; edit it in your own voice.
export const letter = {
  greeting: "Hey there,",
  paragraphs: [
    "I love turning messy ideas into fast, friendly web apps, from the first screen to the last API.",
    "Clean code, smooth interfaces, and AI where it actually helps. That's what I bring to every project.",
    "Got a role, a product or a side project in mind? Let's build it together.",
  ],
  signoff: "Thanks for reading,",
  signature: "Rishu",
};

// PLACEHOLDERS: fill these in and they render automatically.
export const extras = {
  /**
   * Footer "On repeat" card. Paste any Spotify share link (song, album, playlist or podcast),
   * e.g. "https://open.spotify.com/track/0JQ5IMCQQ5dB5kgMbEGSyD?si=...". Empty = placeholder card.
   */
  spotifyUrl: "https://open.spotify.com/track/3yk7PJnryiJ8mAPqsrujzf?si=86a837cc54074c71",
  /** Optional mentoring / booking link (ADPList, Calendly...). Hidden while empty. */
  mentoringUrl: "",
};
