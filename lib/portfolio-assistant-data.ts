import {
  AI_ML_SHOWCASE_PROJECTS,
  CONTACT_SUBJECTS,
  FALLBACK_CERTIFICATIONS,
  FALLBACK_PROJECTS,
  FULLSTACK_SHOWCASE_PROJECTS,
  FRONTEND_SHOWCASE_PROJECTS,
  LMS_SHOWCASE_PROJECTS,
  OTHER_SHOWCASE_PROJECTS,
  PERSONAL_INFO,
  SOCIAL_LINKS,
  type StaticCertification,
  type StaticProject,
} from "@/lib/portfolio-content";

export type SkillCard = {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  shadow: string;
  keywords: string[];
};

export type ServiceCard = {
  id: string;
  title: string;
  description: string;
  icon: string;
  gradient: string;
  keywords: string[];
};

export type ProductCard = {
  id: string;
  title: string;
  category: string;
  description: string;
  outcome: string;
  image: string;
  link: string;
  tags: string[];
  keywords: string[];
};

export type PortfolioSection = {
  id: string;
  label: string;
  summary: string;
  href: string;
  pagePath: string;
  keywords: string[];
};

export type PortfolioPage = {
  id: string;
  title: string;
  path: string;
  description: string;
  keywords: string[];
};

export type ProjectCategoryId = "all" | "frontend" | "fullstack" | "aiml" | "lms" | "other";

export type ProjectCategory = {
  id: ProjectCategoryId;
  label: string;
  description: string;
  keywords: string[];
};

export type PortfolioProject = StaticProject & {
  slug: string;
  categoryId: ProjectCategoryId;
  categoryLabel: string;
};

export type PortfolioCertification = StaticCertification & {
  slug: string;
};

export const HOME_SKILL_CARDS: SkillCard[] = [
  {
    id: "frontend",
    title: "Frontend",
    description:
      "React, TypeScript, JavaScript (ES6+), HTML5, CSS3, responsive design, and cross-browser compatibility for production-ready interfaces.",
    icon: "Code2",
    color: "from-blue-500 to-cyan-600",
    shadow: "shadow-blue-500/20",
    keywords: ["frontend", "react", "typescript", "javascript", "html", "css", "responsive"],
  },
  {
    id: "ui-ux",
    title: "UI/UX",
    description:
      "UX research, wireframing, prototyping, UI design, user-centered design, accessibility, design systems, Figma, and UX/UI implementation.",
    icon: "Rocket",
    color: "from-orange-500 to-red-600",
    shadow: "shadow-orange-500/20",
    keywords: ["ui", "ux", "figma", "wireframe", "prototype", "accessibility", "design system"],
  },
  {
    id: "backend",
    title: "Backend",
    description:
      "Python, Django, REST APIs, and authentication systems for connected frontend-backend workflows and business applications.",
    icon: "ShieldCheck",
    color: "from-emerald-500 to-teal-600",
    shadow: "shadow-emerald-500/20",
    keywords: ["backend", "python", "django", "rest api", "auth", "authentication"],
  },
  {
    id: "database",
    title: "Database",
    description:
      "MySQL, SQL, PostgreSQL, Prisma, data modeling, and query optimization for scalable and maintainable application data layers.",
    icon: "Database",
    color: "from-amber-500 to-orange-600",
    shadow: "shadow-amber-500/20",
    keywords: ["database", "mysql", "sql", "postgresql", "prisma", "data modeling"],
  },
  {
    id: "data-engineering",
    title: "Data Engineering",
    description:
      "Data pipelines, ETL concepts, data modeling, structured data processing, embeddings, and vector-based retrieval workflows.",
    icon: "Calculator",
    color: "from-amber-500 to-orange-600",
    shadow: "shadow-amber-500/20",
    keywords: ["data engineering", "etl", "pipeline", "embeddings", "rag", "vector search"],
  },
  {
    id: "machine-learning-ai",
    title: "Machine Learning / AI",
    description:
      "Machine learning fundamentals, generative AI, RAG pipeline design, AI agent design, LangGraph, LangChain, prompt engineering, AI automation, receipt parsing, and intelligent document processing.",
    icon: "Brain",
    color: "from-purple-500 to-indigo-600",
    shadow: "shadow-purple-500/20",
    keywords: ["ai", "ml", "machine learning", "rag", "langgraph", "langchain", "agents", "automation"],
  },
  {
    id: "tools",
    title: "Tools",
    description:
      "Git, GitHub, Vercel, and API testing workflows that support reliable development, deployment, and collaboration.",
    icon: "Cpu",
    color: "from-sky-500 to-blue-700",
    shadow: "shadow-sky-500/20",
    keywords: ["git", "github", "vercel", "deployment", "testing", "tooling"],
  },
  {
    id: "other",
    title: "Other",
    description:
      "AI integration, performance optimization, product thinking, and CMS support across practical product delivery work.",
    icon: "Workflow",
    color: "from-fuchsia-500 to-violet-600",
    shadow: "shadow-fuchsia-500/20",
    keywords: ["performance", "cms", "product thinking", "integration", "optimization"],
  },
];

export const HOME_SERVICE_CARDS: ServiceCard[] = [
  {
    id: "frontend-development",
    icon: "Code2",
    title: "React & Frontend Development",
    description:
      "Responsive, component-driven interfaces built with React, TypeScript, JavaScript, HTML5, and CSS3 for polished user experiences.",
    gradient: "from-indigo-600 to-blue-500",
    keywords: ["react", "frontend", "typescript", "landing page", "dashboard", "component"],
  },
  {
    id: "full-stack-development",
    icon: "Cpu",
    title: "Full-Stack Web Applications",
    description:
      "End-to-end product development using Python, Django, REST APIs, authentication systems, and modern frontend architecture.",
    gradient: "from-purple-600 to-pink-500",
    keywords: ["full stack", "django", "api", "backend", "web app", "system design"],
  },
  {
    id: "ui-ux-implementation",
    icon: "BarChart",
    title: "UI/UX Implementation",
    description:
      "User-centered UI delivery informed by UX research, wireframes, prototypes, responsive behavior, and accessibility-minded design.",
    gradient: "from-orange-600 to-amber-500",
    keywords: ["ui", "ux", "accessibility", "prototype", "research", "interface"],
  },
  {
    id: "ai-features",
    icon: "Workflow",
    title: "AI Features & Automation",
    description:
      "AI integrations, prompt-driven workflows, automation tooling, and intelligent product features that support real business use cases.",
    gradient: "from-emerald-600 to-teal-500",
    keywords: ["ai", "automation", "prompt", "agent", "rag", "workflow"],
  },
];

export const HOME_FEATURED_PRODUCTS: ProductCard[] = [
  {
    id: "qb-ai",
    title: "QB AI",
    category: "AI Financial Platform",
    description:
      "Production-grade full-stack AI financial platform built with TypeScript, Next.js, React, Prisma, and PostgreSQL, combining RAG, AI agents, receipt parsing, collaboration, budgets, assets, liabilities, and financial statements.",
    outcome:
      "Delivered a modern finance + AI product with real-time workflows, role-based collaboration, and production-ready product engineering.",
    image: "/qb-image.jpg",
    link: "https://qb-ai.vercel.app/",
    tags: ["Next.js", "Prisma", "PostgreSQL", "LangGraph", "Clerk", "Gemini AI"],
    keywords: ["finance", "rag", "agents", "collaboration", "receipt parsing", "qb ai"],
  },
  {
    id: "cash-incentive-solutions",
    title: "Cash Incentive Solutions",
    category: "FinTech Automation Platform",
    description:
      "AI automation-based fintech platform built for Hoda Vasi Chowdhury & Co to streamline cash incentive workflows with validation, real-time calculations, reporting, and certificate generation.",
    outcome:
      "Built and maintained a long-running production system with real business impact, reliability, and continuous improvement.",
    image: "/images/products/cash-incentive.png",
    link: "https://cashincentivesolutions.com/",
    tags: ["Django", "FinTech", "AI Automation", "Business Workflow"],
    keywords: ["fintech", "django", "automation", "certificate generation", "reporting"],
  },
];

export const PORTFOLIO_SECTIONS: PortfolioSection[] = [
  {
    id: "home",
    label: "Home",
    summary: "Hero section with role summary, primary calls to action, and resume access.",
    href: "/#home",
    pagePath: "/",
    keywords: ["home", "hero", "intro", "overview", "landing"],
  },
  {
    id: "skills",
    label: "Skills",
    summary: "Core frontend, backend, database, data engineering, and AI capabilities.",
    href: "/#skills",
    pagePath: "/",
    keywords: ["skills", "expertise", "stack", "technologies", "capabilities"],
  },
  {
    id: "products",
    label: "Products",
    summary: "Featured enterprise products with production and business impact.",
    href: "/#products",
    pagePath: "/",
    keywords: ["products", "featured work", "enterprise", "showcase"],
  },
  {
    id: "services",
    label: "Services",
    summary: "Client-facing service offerings across React, full-stack, UI/UX, and AI.",
    href: "/#services",
    pagePath: "/",
    keywords: ["services", "offerings", "consulting", "freelance", "support"],
  },
  {
    id: "contact",
    label: "Contact",
    summary: "Contact form, email, phone, location, and social profiles.",
    href: "/#contact",
    pagePath: "/",
    keywords: ["contact", "email", "phone", "reach out", "hire", "let's talk"],
  },
];

export const PORTFOLIO_PAGES: PortfolioPage[] = [
  {
    id: "home",
    title: "Portfolio Home",
    path: "/",
    description: "Primary landing page with the main portfolio sections.",
    keywords: ["home", "landing", "portfolio"],
  },
  {
    id: "projects",
    title: "Projects Page",
    path: "/projects",
    description: "Detailed project gallery with filters for frontend, full stack, AI, LMS, and other work.",
    keywords: ["projects", "portfolio", "case studies", "work", "project gallery"],
  },
  {
    id: "certifications",
    title: "Certifications Page",
    path: "/certifications",
    description: "Searchable certifications across frontend, React, backend, UI/UX, AI, and data topics.",
    keywords: ["certifications", "certificates", "credentials", "verification"],
  },
];

export const PROJECT_CATEGORY_OPTIONS: ProjectCategory[] = [
  {
    id: "all",
    label: "All Projects",
    description: "Full project showcase across every category.",
    keywords: ["all", "everything", "all projects", "full portfolio"],
  },
  {
    id: "frontend",
    label: "Frontend Projects",
    description: "Responsive, interface-led product work.",
    keywords: ["frontend", "ui", "ux", "react ui", "landing page"],
  },
  {
    id: "fullstack",
    label: "Full Stack Projects",
    description: "End-to-end product systems with backend and data layers.",
    keywords: ["full stack", "backend", "api", "system", "platform"],
  },
  {
    id: "aiml",
    label: "Machine Learning & AI",
    description: "AI-integrated and automation-focused applications.",
    keywords: ["ai", "machine learning", "rag", "automation", "agent"],
  },
  {
    id: "lms",
    label: "Learning Management System",
    description: "Education and knowledge-delivery products.",
    keywords: ["lms", "learning", "education", "course", "training"],
  },
  {
    id: "other",
    label: "Other Projects",
    description: "Additional product work that complements the main categories.",
    keywords: ["other", "misc", "additional"],
  },
];

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function attachProjectCategory(projects: StaticProject[], categoryId: ProjectCategoryId): PortfolioProject[] {
  const categoryLabel =
    PROJECT_CATEGORY_OPTIONS.find((entry) => entry.id === categoryId)?.label ?? "Projects";

  return projects.map((project) => ({
    ...project,
    slug: slugify(project.title),
    categoryId,
    categoryLabel,
  }));
}

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  ...attachProjectCategory(FRONTEND_SHOWCASE_PROJECTS, "frontend"),
  ...attachProjectCategory(FULLSTACK_SHOWCASE_PROJECTS, "fullstack"),
  ...attachProjectCategory(AI_ML_SHOWCASE_PROJECTS, "aiml"),
  ...attachProjectCategory(LMS_SHOWCASE_PROJECTS, "lms"),
  ...attachProjectCategory(OTHER_SHOWCASE_PROJECTS, "other"),
];

export const PORTFOLIO_CERTIFICATIONS: PortfolioCertification[] = FALLBACK_CERTIFICATIONS.map((item) => ({
  ...item,
  slug: slugify(item.name),
}));

export const PORTFOLIO_EXPERIENCE_HIGHLIGHTS = [
  {
    role: "React Developer & AI Engineer",
    company: "Recom",
    period: "July 2025 - Present",
    summary:
      "Develops React applications, AI-powered features, API-connected workflows, and UI/UX improvements in a production setting.",
  },
  {
    role: "IT Specialist & Full Stack Developer",
    company: "Hoda Vasi Chowdhury & Co",
    period: "2018 - Present",
    summary:
      "Built and maintains Cash Incentive Solutions, a Django-based fintech platform with reporting, validation, certificate generation, and AI automation.",
  },
  {
    role: "Freelance Product Developer",
    company: "Independent Client Work",
    period: "Ongoing",
    summary:
      "Ships business websites and web applications with a focus on frontend quality, maintainability, and real-world usability.",
  },
];

export const PORTFOLIO_ADVISOR_QUICK_PROMPTS = [
  "Show me Abdullah's AI projects.",
  "Which section should I open to review certifications?",
  "Can Abdullah help architect a fintech MVP?",
  "What frontend skills does Abdullah have?",
  "Take me to the contact section.",
];

export function buildPortfolioAssistantSnapshot() {
  return {
    owner: {
      ...PERSONAL_INFO,
      roles: ["Full-Stack Engineer", "Frontend Engineer", "UI/UX Engineer", "AI Engineer"],
      availability: "Open to React, frontend, AI, freelance, and product collaboration roles.",
    },
    sections: PORTFOLIO_SECTIONS,
    pages: PORTFOLIO_PAGES,
    skills: HOME_SKILL_CARDS.map((item) => ({
      title: item.title,
      description: item.description,
      keywords: item.keywords,
    })),
    services: HOME_SERVICE_CARDS.map((item) => ({
      title: item.title,
      description: item.description,
      keywords: item.keywords,
    })),
    featuredProducts: HOME_FEATURED_PRODUCTS,
    projects: PORTFOLIO_PROJECTS,
    featuredProjects: FALLBACK_PROJECTS,
    projectCategories: PROJECT_CATEGORY_OPTIONS,
    certifications: PORTFOLIO_CERTIFICATIONS,
    certificationOrganizations: Array.from(
      new Set(PORTFOLIO_CERTIFICATIONS.map((entry) => entry.org)),
    ).sort(),
    contactSubjects: [...CONTACT_SUBJECTS],
    socials: [...SOCIAL_LINKS],
    experience: PORTFOLIO_EXPERIENCE_HIGHLIGHTS,
    strengths: [
      "Production-grade React and Next.js delivery",
      "Frontend systems with strong UI/UX execution",
      "Full-stack development with Django, APIs, SQL, and Prisma",
      "AI integration, RAG workflows, and AI agents",
      "Fintech, automation, and document-driven systems",
    ],
  };
}
