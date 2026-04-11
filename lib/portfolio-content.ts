export const PERSONAL_INFO = {
  name: "Abdullah Rajin",
  location: "Dhaka, Bangladesh",
  email: "abdullahalrajinaideveloper@gmail.com",
  phone: "+8801704532562",
  github: "https://github.com/RajinAIDeveloper",
  portfolio: "https://abdullah-al-rajin.vercel.app/",
  linkedin: "https://www.linkedin.com/in/abdullah-al-rajin-8a1733369",
  resumePdf: "/resume/Abdullah Rajin.pdf",
  resumeDocx: "/resume/Abdullah Rajin.docx",
  summary:
    "Results-driven Full-Stack, Frontend, UI/UX & AI Engineer building production-ready web applications, business systems, and AI-powered digital products.",
} as const;

export const SOCIAL_LINKS = [
  { kind: "linkedin", label: "LinkedIn", href: PERSONAL_INFO.linkedin },
  { kind: "github", label: "GitHub", href: PERSONAL_INFO.github },
  { kind: "portfolio", label: "Portfolio", href: PERSONAL_INFO.portfolio },
  { kind: "email", label: "Email", href: `mailto:${PERSONAL_INFO.email}` },
] as const;

export const CONTACT_SUBJECTS = [
  "React Frontend Development",
  "Full-Stack Web Application",
  "UI/UX Implementation",
  "AI Feature Integration",
  "Product Collaboration",
] as const;

export const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Products", href: "#products" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
] as const;

export type StaticProject = {
  title: string;
  client?: string;
  description: string;
  techStack: string[];
  outcome?: string;
  imageUrl?: string;
  demoUrl?: string;
  githubUrl?: string;
  isFeatured?: boolean;
};

export const FALLBACK_PROJECTS: StaticProject[] = [
  {
    title: "QB AI",
    client: "Independent Product",
    description:
      "Production-grade AI financial platform with RAG, AI agents, real-time collaboration, receipt parsing, multi-account expense tracking, budgets, liabilities, and financial statement generation.",
    techStack: [
      "TypeScript",
      "Next.js",
      "React",
      "Prisma",
      "PostgreSQL",
      "LangGraph",
      "Gemini",
      "WebSockets",
      "Clerk",
    ],
    outcome:
      "Delivered a complete AI-powered finance product that combines collaboration, automation, and modern UI/UX.",
    imageUrl: "/qb-image.jpg",
    demoUrl: "https://qb-ai.vercel.app/",
    isFeatured: true,
  },
  {
    title: "Cash Incentive Solutions",
    client: "Hoda Vasi Chowdhury & Co",
    description:
      "AI automation-based fintech platform built to automate complex cash incentive workflows, real-time calculations, reporting, validation, and certificate generation for businesses.",
    techStack: [
      "Python",
      "Django",
      "JavaScript",
      "HTML",
      "CSS",
      "MySQL",
      "AI Automation",
    ],
    outcome:
      "Owned and maintained a long-running production platform with real business impact and continuous improvements.",
    imageUrl: "/images/products/cash-incentive.png",
    demoUrl: "https://cashincentivesolutions.com/",
    isFeatured: true,
  },
  {
    title: "Islamic AI",
    description:
      "AI-powered frontend-focused application delivering interactive knowledge-based responses through a responsive and performance-conscious UI.",
    techStack: ["React", "TypeScript", "AI Integration", "Responsive UI"],
    outcome:
      "Showcases frontend engineering, UI/UX execution, and AI integration in a polished public product.",
    imageUrl: "/islamic.png",
    demoUrl: "https://islamic-ai-zeta.vercel.app/",
    githubUrl: "https://github.com/RajinAIDeveloper/islamic_ai",
    isFeatured: true,
  },
  {
    title: "AI Career Development",
    description:
      "Frontend-focused AI web application built around clean UI/UX, interactive workflows, and structured component architecture.",
    techStack: ["React", "TypeScript", "AI Features", "UI/UX"],
    outcome:
      "Demonstrates the ability to pair AI-assisted workflows with responsive, user-centered delivery.",
    imageUrl: "/career.png",
    demoUrl: "https://ai-career-development.vercel.app/",
    githubUrl: "https://github.com/RajinAIDeveloper/AI-Career-Development",
    isFeatured: false,
  },
  {
    title: "Everlace",
    description:
      "Modern React application built with full TypeScript implementation and a scalable, strongly typed frontend architecture.",
    techStack: ["React", "TypeScript", "Component Architecture"],
    outcome:
      "Improved maintainability, reliability, and long-term scalability through strict typing and clear structure.",
    imageUrl: "/ever.png",
    demoUrl: "https://everlace.vercel.app/",
    githubUrl: "https://github.com/RajinAIDeveloper/everlace",
    isFeatured: false,
  },
  {
    title: "PDF Genius AI",
    description:
      "AI-based document processing tool focused on extracting value from files and streamlining document-driven workflows.",
    techStack: ["AI", "Document Processing", "Automation"],
    imageUrl: "/genius.png",
    githubUrl: "https://github.com/RajinAIDeveloper/pdf-genius-ai",
    isFeatured: false,
  },
];

export const FRONTEND_SHOWCASE_PROJECTS: StaticProject[] = [
  {
    title: "Port Housing",
    client: "Frontend Demo",
    description:
      "Frontend-focused housing showcase project centered on responsive layouts, modern UI structure, and clean user-facing presentation.",
    techStack: ["React", "Responsive UI", "Frontend Architecture"],
    outcome:
      "Demonstrates practical frontend execution, layout composition, and polished responsive presentation.",
    imageUrl: "/port.png",
    demoUrl: "https://port-housing.vercel.app/",
    isFeatured: true,
  },
  {
    title: "Crowd Funding Demo",
    client: "Frontend Demo",
    description:
      "Frontend crowdfunding showcase built around modern landing-page execution, user-focused layout sections, and responsive interface patterns.",
    techStack: ["React", "UI/UX", "Responsive Design"],
    outcome:
      "Highlights clean frontend delivery, structured visual hierarchy, and interface-focused product presentation.",
    imageUrl: "/crowd.png",
    demoUrl: "https://crowd-funding-demo1.vercel.app/",
    isFeatured: true,
  },
  {
    title: "Islamic AI",
    client: "AI Frontend Project",
    description:
      "AI-powered frontend-focused web application delivering interactive knowledge-based responses with responsive UI, modern component structure, and performance-conscious implementation.",
    techStack: ["React", "TypeScript", "AI Integration", "Responsive UI"],
    outcome:
      "Demonstrates strong frontend engineering, UI/UX execution, and practical AI integration in a polished public product.",
    imageUrl: "/islamic.png",
    demoUrl: "https://islamic-ai-zeta.vercel.app/",
    githubUrl: "https://github.com/RajinAIDeveloper/islamic_ai",
    isFeatured: true,
  },
];

export const FULLSTACK_SHOWCASE_PROJECTS: StaticProject[] = [
  {
    title: "QB AI",
    client: "Full-Stack AI Product",
    description:
      "Production-grade full-stack AI financial platform built with TypeScript, Next.js, React, Prisma, and PostgreSQL, combining RAG, AI agents, collaboration, receipt parsing, budgets, assets, liabilities, and financial statements.",
    techStack: [
      "TypeScript",
      "Next.js",
      "React",
      "Prisma",
      "PostgreSQL",
      "LangGraph",
      "Clerk",
      "Gemini AI",
    ],
    outcome:
      "Delivered a modern AI finance platform with real-time workflows, collaboration, and production-ready product engineering.",
    imageUrl: "/qb-image.jpg",
    demoUrl: "https://qb-ai.vercel.app/",
    isFeatured: true,
  },
  {
    title: "Cash Incentive Solutions",
    client: "Full-Stack FinTech Product",
    description:
      "AI automation-based fintech platform built for Hoda Vasi Chowdhury & Co to streamline cash incentive workflows with validation, real-time calculations, reporting, and certificate generation.",
    techStack: [
      "Python",
      "Django",
      "JavaScript",
      "HTML",
      "CSS",
      "MySQL",
      "AI Automation",
    ],
    outcome:
      "Built and maintained a long-running production platform with measurable business impact and continuous improvement.",
    imageUrl: "/images/products/cash-incentive.png",
    demoUrl: "https://cashincentivesolutions.com/",
    isFeatured: true,
  },
];

export const AI_ML_SHOWCASE_PROJECTS: StaticProject[] = [
  {
    title: "AI Career Development",
    client: "Machine Learning & AI Project",
    description:
      "Frontend-focused AI web application built with clean UI/UX and interactive workflows, with a strong focus on user experience, responsiveness, and structured frontend architecture.",
    techStack: ["React", "TypeScript", "AI Features", "UI/UX"],
    outcome:
      "Demonstrates the ability to combine AI features with polished frontend delivery.",
    imageUrl: "/career.png",
    demoUrl: "https://ai-career-development.vercel.app/",
    githubUrl: "https://github.com/RajinAIDeveloper/AI-Career-Development",
    isFeatured: true,
  },
  {
    title: "PDF Genius AI",
    client: "Machine Learning & AI Project",
    description:
      "AI-based document processing tool focused on extracting value from uploaded files and supporting practical document-driven workflows.",
    techStack: ["AI", "Document Processing", "Automation"],
    outcome:
      "Demonstrates applied AI work in intelligent document processing and structured automation.",
    imageUrl: "/genius.png",
    githubUrl: "https://github.com/RajinAIDeveloper/pdf-genius-ai",
    isFeatured: true,
  },
];

export const LMS_SHOWCASE_PROJECTS: StaticProject[] = [
  {
    title: "Pharmacy Prep",
    client: "Learning Management System",
    description:
      "User-focused learning platform designed and deployed to support structured educational workflows and accessible learning experiences.",
    techStack: ["Learning Platform", "UI/UX", "Responsive Design"],
    outcome:
      "Demonstrates the ability to deliver a clean, user-centered platform for learning and content access.",
    imageUrl: "/pharmacy.png",
    demoUrl: "https://pharmacy-prep.vercel.app/",
    isFeatured: true,
  },
];

export const OTHER_SHOWCASE_PROJECTS: StaticProject[] = [
  {
    title: "Everlace",
    client: "Other Project",
    description:
      "Modern web application built using React and full TypeScript implementation with strong typing, clean structure, and scalable frontend architecture.",
    techStack: ["React", "TypeScript", "Frontend Architecture"],
    outcome:
      "Improved maintainability, scalability, and reliability through strong typing and structured application logic.",
    imageUrl: "/ever.png",
    demoUrl: "https://everlace.vercel.app/",
    githubUrl: "https://github.com/RajinAIDeveloper/everlace",
    isFeatured: true,
  },
];

export type StaticCertification = {
  name: string;
  org: string;
  category: string;
  date?: string;
  credentialUrl: string;
  colorFrom: string;
  colorTo: string;
};

export const FALLBACK_CERTIFICATIONS: StaticCertification[] = [
  {
    name: "Meta Front-End Developer Specialization",
    org: "Meta",
    category: "Frontend Engineering",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/professional-cert/B4ZBOU6EP58A",
    colorFrom: "#2563eb",
    colorTo: "#4f46e5",
  },
  {
    name: "Meta React Specialization",
    org: "Meta",
    category: "React Development",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/T1Z8MNMTPYTG",
    colorFrom: "#2563eb",
    colorTo: "#06b6d4",
  },
  {
    name: "Meta React Native Specialization",
    org: "Meta",
    category: "Mobile Development",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/7TNQD7EZGWAL",
    colorFrom: "#06b6d4",
    colorTo: "#2563eb",
  },
  {
    name: "Meta Backend Developer Specialization",
    org: "Meta",
    category: "Backend Development",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/F7L93P8Y8ILR",
    colorFrom: "#2563eb",
    colorTo: "#14b8a6",
  },
  {
    name: "Meta Full Stack Developer: Front-End & Back-End from Scratch",
    org: "Meta",
    category: "Full-Stack Development",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/A66WBE8TO0NR",
    colorFrom: "#1d4ed8",
    colorTo: "#8b5cf6",
  },
  {
    name: "Meta Database Engineer Specialization",
    org: "Meta",
    category: "Database Engineering",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/professional-cert/WSNJD7YGY5GY",
    colorFrom: "#1d4ed8",
    colorTo: "#22c55e",
  },
  {
    name: "Google UX Design Professional Certificate",
    org: "Google",
    category: "UI/UX Design",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/professional-cert/DRZJ8G7TG076",
    colorFrom: "#ef4444",
    colorTo: "#eab308",
  },
  {
    name: "Google Cloud Generative AI Leader",
    org: "Google",
    category: "Generative AI",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/professional-cert/ZEMFNO3YPQG2",
    colorFrom: "#3b82f6",
    colorTo: "#22c55e",
  },
  {
    name: "Google Data Analytics Professional Certificate",
    org: "Google",
    category: "Data Analytics",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/professional-cert/LU49DACPTGZ2",
    colorFrom: "#10b981",
    colorTo: "#3b82f6",
  },
  {
    name: "IBM Generative AI for Cybersecurity Professionals",
    org: "IBM",
    category: "AI Security",
    credentialUrl:
      "https://www.coursera.org/account/accomplishments/specialization/T854LY3Y3G6D",
    colorFrom: "#1d4ed8",
    colorTo: "#60a5fa",
  },
];
