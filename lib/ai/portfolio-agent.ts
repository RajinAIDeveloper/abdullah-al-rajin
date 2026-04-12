import {
  PORTFOLIO_ADVISOR_QUICK_PROMPTS,
  PORTFOLIO_CERTIFICATIONS,
  PORTFOLIO_EXPERIENCE_HIGHLIGHTS,
  PORTFOLIO_PAGES,
  PORTFOLIO_PROJECTS,
  PORTFOLIO_SECTIONS,
  PROJECT_CATEGORY_OPTIONS,
  buildPortfolioAssistantSnapshot,
  type PortfolioPage,
  type PortfolioSection,
  type ProjectCategory,
  type ProjectCategoryId,
} from "@/lib/portfolio-assistant-data";

export type SupportedLanguage = "en" | "bn";

export type ConversationTurn = {
  role: "user" | "assistant";
  content: string;
};

export type PortfolioToolAction =
  | {
      type: "navigate";
      label: string;
      path: string;
      hash?: string;
      query?: Record<string, string>;
    }
  | {
      type: "open_external";
      label: string;
      url: string;
      target?: "_blank" | "_self";
    };

export type PortfolioActionState = {
  operation: "navigate";
  status: "collecting";
  draft: {
    targetType?: "section" | "projects" | "certifications" | "page";
  };
  summary?: string;
} | null;

type SearchResult = {
  kind: "section" | "page" | "project" | "certification" | "skill" | "service" | "experience";
  title: string;
  description: string;
  score: number;
  href?: string;
};

type LocalActionResolution = {
  handled: boolean;
  reply?: string;
  state?: PortfolioActionState;
  action?: PortfolioToolAction;
};

const snapshot = buildPortfolioAssistantSnapshot();

const ACTION_STOP_WORDS = new Set([
  "a",
  "about",
  "advice",
  "all",
  "an",
  "and",
  "can",
  "certification",
  "certifications",
  "certificate",
  "certificates",
  "for",
  "go",
  "help",
  "i",
  "me",
  "my",
  "navigate",
  "open",
  "page",
  "please",
  "project",
  "projects",
  "section",
  "show",
  "skills",
  "take",
  "the",
  "to",
  "view",
]);

function normalizeText(value: string) {
  return value.toLowerCase().replace(/\s+/g, " ").trim();
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function tokenize(value: string) {
  return normalizeText(value)
    .replace(/[^a-z0-9\s]+/g, " ")
    .split(/\s+/)
    .filter(Boolean);
}

function unique<T>(values: T[]) {
  return Array.from(new Set(values));
}

function computeMatchScore(text: string, terms: string[]) {
  return terms.reduce((score, term) => {
    if (!term || term.length < 3) return score;
    const pattern = new RegExp(`\\b${term}`, "i");
    if (pattern.test(text)) return score + Math.max(term.length, 2);
    return score;
  }, 0);
}

function findSection(text: string): PortfolioSection | null {
  const normalized = normalizeText(text);
  const terms = unique(tokenize(normalized));
  if (terms.length === 0) return null;

  const ranked = PORTFOLIO_SECTIONS
    .map((section) => ({
      section,
      score: computeMatchScore(
        `${section.id} ${section.label.toLowerCase()} ${section.summary.toLowerCase()} ${section.keywords.join(" ")}`,
        terms,
      ),
    }))
    .sort((a, b) => b.score - a.score);

  return ranked[0] && ranked[0].score >= 5 ? ranked[0].section : null;
}

function findPage(text: string): PortfolioPage | null {
  const normalized = normalizeText(text);
  const terms = unique(tokenize(normalized));
  if (terms.length === 0) return null;

  const ranked = PORTFOLIO_PAGES
    .map((page) => ({
      page,
      score: computeMatchScore(
        `${page.id} ${page.title.toLowerCase()} ${page.description.toLowerCase()} ${page.keywords.join(" ")}`,
        terms,
      ),
    }))
    .sort((a, b) => b.score - a.score);

  return ranked[0] && ranked[0].score >= 5 ? ranked[0].page : null;
}

function findProjectCategory(text: string): ProjectCategory | null {
  const normalized = normalizeText(text);
  const terms = unique(tokenize(normalized));
  if (terms.length === 0) return null;

  const ranked = PROJECT_CATEGORY_OPTIONS.filter((entry) => entry.id !== "all")
    .map((category) => ({
      category,
      score: computeMatchScore(
        `${category.id} ${category.label.toLowerCase()} ${category.description.toLowerCase()} ${category.keywords.join(" ")}`,
        terms,
      ),
    }))
    .sort((a, b) => b.score - a.score);

  return ranked[0] && ranked[0].score >= 4 ? ranked[0].category : null;
}

function findProject(text: string) {
  const normalized = normalizeText(text);
  const ranked = PORTFOLIO_PROJECTS.map((project) => ({
    project,
    score: computeMatchScore(
      [
        project.title,
        project.client,
        project.description,
        project.outcome,
        project.categoryLabel,
        project.techStack.join(" "),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase(),
      unique(tokenize(normalized)),
    ),
  })).sort((a, b) => b.score - a.score);

  return ranked[0] && ranked[0].score >= 7 ? ranked[0].project : null;
}

function findCertificationCategory(text: string) {
  const normalized = normalizeText(text);
  const categories = unique(PORTFOLIO_CERTIFICATIONS.map((entry) => entry.category));
  const matches = categories
    .map((category) => ({
      category,
      score: computeMatchScore(category.toLowerCase(), unique(tokenize(normalized))),
    }))
    .sort((a, b) => b.score - a.score);

  return matches[0] && matches[0].score >= 4 ? matches[0].category : null;
}

function findCertificationOrganization(text: string) {
  const normalized = normalizeText(text);
  const organizations = unique(PORTFOLIO_CERTIFICATIONS.map((entry) => entry.org));
  const matches = organizations
    .map((org) => ({
      org,
      score: computeMatchScore(org.toLowerCase(), unique(tokenize(normalized))),
    }))
    .sort((a, b) => b.score - a.score);

  return matches[0] && matches[0].score >= 3 ? matches[0].org : null;
}

function findCertification(text: string) {
  const normalized = normalizeText(text);
  const ranked = PORTFOLIO_CERTIFICATIONS.map((certification) => ({
    certification,
    score: computeMatchScore(
      `${certification.name} ${certification.category} ${certification.org}`.toLowerCase(),
      unique(tokenize(normalized)),
    ),
  })).sort((a, b) => b.score - a.score);

  return ranked[0] && ranked[0].score >= 8 ? ranked[0].certification : null;
}

function extractSearchPhrase(text: string) {
  const terms = tokenize(text).filter((term) => !ACTION_STOP_WORDS.has(term) && term.length > 2);
  return terms.slice(0, 4).join(" ");
}

function buildNavigateAction(
  label: string,
  path: string,
  options?: { hash?: string; query?: Record<string, string | undefined> },
): PortfolioToolAction {
  const query = Object.fromEntries(
    Object.entries(options?.query ?? {}).filter(([, value]) => typeof value === "string" && value.length > 0),
  ) as Record<string, string>;

  return {
    type: "navigate",
    label,
    path,
    ...(options?.hash ? { hash: options.hash } : {}),
    ...(Object.keys(query).length > 0 ? { query } : {}),
  };
}

export function buildPortfolioDomainSnapshot(scopeId?: string | null) {
  const normalizedScope = normalizeText(scopeId ?? "");
  const focusedSection = PORTFOLIO_SECTIONS.find(
    (entry) => entry.id === normalizedScope || entry.href === normalizedScope || slugify(entry.label) === normalizedScope,
  );
  const focusedPage = PORTFOLIO_PAGES.find(
    (entry) => entry.id === normalizedScope || entry.path === normalizedScope || slugify(entry.title) === normalizedScope,
  );
  const focusedCategory = PROJECT_CATEGORY_OPTIONS.find((entry) => entry.id === normalizedScope);

  return {
    scope: focusedSection?.id ?? focusedPage?.id ?? focusedCategory?.id ?? "portfolio",
    hasData: true,
    owner: {
      name: snapshot.owner.name,
      location: snapshot.owner.location,
      email: snapshot.owner.email,
      phone: snapshot.owner.phone,
      summary: snapshot.owner.summary,
      roles: snapshot.owner.roles,
      availability: snapshot.owner.availability,
    },
    counts: {
      sections: snapshot.sections.length,
      skills: snapshot.skills.length,
      services: snapshot.services.length,
      featuredProducts: snapshot.featuredProducts.length,
      projects: snapshot.projects.length,
      certifications: snapshot.certifications.length,
    },
    focus:
      focusedSection || focusedPage || focusedCategory
        ? {
            type: focusedSection ? "section" : focusedPage ? "page" : "project-category",
            id: focusedSection?.id ?? focusedPage?.id ?? focusedCategory?.id,
            title: focusedSection?.label ?? focusedPage?.title ?? focusedCategory?.label,
            summary: focusedSection?.summary ?? focusedPage?.description ?? focusedCategory?.description,
          }
        : null,
    sections: snapshot.sections,
    pages: snapshot.pages,
    strengths: snapshot.strengths,
    experience: snapshot.experience,
    services: snapshot.services,
    skillHighlights: snapshot.skills.slice(0, 8),
    featuredProducts: snapshot.featuredProducts,
    projectCategories: snapshot.projectCategories,
    projectHighlights: snapshot.projects.slice(0, 8).map((project) => ({
      title: project.title,
      category: project.categoryLabel,
      description: project.description,
      outcome: project.outcome,
      techStack: project.techStack,
      demoUrl: project.demoUrl,
      githubUrl: project.githubUrl,
    })),
    certificationHighlights: snapshot.certifications.slice(0, 10).map((certification) => ({
      name: certification.name,
      org: certification.org,
      category: certification.category,
      credentialUrl: certification.credentialUrl,
    })),
    contact: {
      email: snapshot.owner.email,
      phone: snapshot.owner.phone,
      location: snapshot.owner.location,
      subjects: snapshot.contactSubjects,
      socials: snapshot.socials,
    },
    quickPrompts: PORTFOLIO_ADVISOR_QUICK_PROMPTS,
  };
}

function buildSearchResults(question: string): SearchResult[] {
  const normalized = normalizeText(question);
  const terms = unique(tokenize(normalized));

  const results: SearchResult[] = [
    ...snapshot.sections.map((section) => ({
      kind: "section" as const,
      title: section.label,
      description: section.summary,
      href: section.href,
      score: computeMatchScore(
        `${section.label.toLowerCase()} ${section.summary.toLowerCase()} ${section.keywords.join(" ")}`,
        terms,
      ),
    })),
    ...snapshot.pages.map((page) => ({
      kind: "page" as const,
      title: page.title,
      description: page.description,
      href: page.path,
      score: computeMatchScore(
        `${page.title.toLowerCase()} ${page.description.toLowerCase()} ${page.keywords.join(" ")}`,
        terms,
      ),
    })),
    ...snapshot.projects.map((project) => ({
      kind: "project" as const,
      title: project.title,
      description: `${project.categoryLabel}. ${project.description}`,
      href: "/projects",
      score: computeMatchScore(
        [
          project.title,
          project.client,
          project.description,
          project.outcome,
          project.categoryLabel,
          project.techStack.join(" "),
        ]
          .filter(Boolean)
          .join(" ")
          .toLowerCase(),
        terms,
      ),
    })),
    ...snapshot.certifications.map((certification) => ({
      kind: "certification" as const,
      title: certification.name,
      description: `${certification.org} · ${certification.category}`,
      href: "/certifications",
      score: computeMatchScore(
        `${certification.name} ${certification.org} ${certification.category}`.toLowerCase(),
        terms,
      ),
    })),
    ...snapshot.skills.map((skill) => ({
      kind: "skill" as const,
      title: skill.title,
      description: skill.description,
      href: "/#skills",
      score: computeMatchScore(
        `${skill.title.toLowerCase()} ${skill.description.toLowerCase()} ${skill.keywords.join(" ")}`,
        terms,
      ),
    })),
    ...snapshot.services.map((service) => ({
      kind: "service" as const,
      title: service.title,
      description: service.description,
      href: "/#services",
      score: computeMatchScore(
        `${service.title.toLowerCase()} ${service.description.toLowerCase()} ${service.keywords.join(" ")}`,
        terms,
      ),
    })),
    ...PORTFOLIO_EXPERIENCE_HIGHLIGHTS.map((experience) => ({
      kind: "experience" as const,
      title: `${experience.role} at ${experience.company}`,
      description: experience.summary,
      score: computeMatchScore(
        `${experience.role} ${experience.company} ${experience.summary}`.toLowerCase(),
        terms,
      ),
    })),
  ];

  return results.filter((result) => result.score > 0).sort((a, b) => b.score - a.score);
}

function buildLocalArchitectureAdvice(question: string) {
  const normalized = normalizeText(question);
  const fintechRelevant = normalized.includes("fintech") || normalized.includes("finance");
  const aiRelevant = normalized.includes("ai") || normalized.includes("agent") || normalized.includes("rag");
  const frontendRelevant = normalized.includes("frontend") || normalized.includes("ui") || normalized.includes("ux");

  const evidence: string[] = [];
  if (fintechRelevant) {
    evidence.push("Cash Incentive Solutions and QB AI show hands-on fintech and financial workflow experience.");
  }
  if (aiRelevant) {
    evidence.push("The portfolio includes AI agents, RAG-style products, automation, and document-processing work.");
  }
  if (frontendRelevant) {
    evidence.push("Frontend delivery is backed by React, TypeScript, UI/UX implementation, and Meta/Google certifications.");
  }
  if (evidence.length === 0) {
    evidence.push("The portfolio spans React, Next.js, Django, databases, UI/UX, and AI integration.");
  }

  return [
    "Yes. Abdullah can contribute as a portfolio-side solutions architect for product planning, technical direction, and implementation.",
    `Relevant evidence: ${evidence.join(" ")}`,
    "A practical engagement would usually cover scope definition, architecture tradeoffs, delivery sequencing, UI/system design, and then implementation support.",
    "If you want, ask for a frontend architecture, full-stack MVP plan, AI integration outline, or a fintech-specific recommendation.",
  ].join("\n\n");
}

export function buildLocalPortfolioAnswer(question: string, language: SupportedLanguage = "en") {
  const normalized = normalizeText(question);
  const searchResults = buildSearchResults(question).slice(0, 4);
  const topProjects = searchResults.filter((item) => item.kind === "project").slice(0, 3);
  const topCertifications = searchResults.filter((item) => item.kind === "certification").slice(0, 3);
  const topSkills = searchResults.filter((item) => item.kind === "skill").slice(0, 3);
  const topServices = searchResults.filter((item) => item.kind === "service").slice(0, 3);

  if (language === "bn") {
    if (
      normalized.includes("architecture") ||
      normalized.includes("architect") ||
      normalized.includes("solution") ||
      normalized.includes("mvp")
    ) {
      return [
        "হ্যাঁ, Abdullah Rajin প্রোডাক্ট আর্কিটেকচার, AI integration, frontend system design, এবং full-stack MVP planning এ সাহায্য করতে পারেন।",
        "প্রাসঙ্গিক অভিজ্ঞতার মধ্যে আছে QB AI, Cash Incentive Solutions, React/Next.js delivery, Django-based systems, এবং AI automation workflow.",
        "আপনি চাইলে আমি fintech MVP, SaaS architecture, frontend system, বা AI feature roadmap নিয়ে নির্দিষ্ট প্রস্তাব দিতে পারি।",
      ].join("\n\n");
    }

    return [
      `${snapshot.owner.name} একজন Full-Stack, Frontend, UI/UX ও AI Engineer।`,
      topSkills.length > 0
        ? `সবচেয়ে প্রাসঙ্গিক skill: ${topSkills.map((item) => item.title).join(", ")}।`
        : `মূল শক্তি: ${snapshot.strengths.slice(0, 4).join(", ")}।`,
      topProjects.length > 0
        ? `ম্যাচ করা project: ${topProjects.map((item) => item.title).join(", ")}।`
        : `Projects দেখতে চাইলে \`/projects\` আর certifications দেখতে চাইলে \`/certifications\` খুলতে পারেন।`,
    ].join("\n\n");
  }

  if (
    normalized.includes("architecture") ||
    normalized.includes("architect") ||
    normalized.includes("solution") ||
    normalized.includes("mvp")
  ) {
    return buildLocalArchitectureAdvice(question);
  }

  if (
    normalized.includes("contact") ||
    normalized.includes("email") ||
    normalized.includes("phone") ||
    normalized.includes("hire")
  ) {
    return [
      `You can reach ${snapshot.owner.name} at ${snapshot.owner.email} or ${snapshot.owner.phone}.`,
      `Location: ${snapshot.owner.location}. The contact section on the home page and the social links are the best next step for direct outreach.`,
      "If you want, I can also take you to the contact section or the resume.",
    ].join("\n\n");
  }

  if (normalized.includes("certification") || normalized.includes("certificate") || normalized.includes("credential")) {
    const certificationText =
      topCertifications.length > 0
        ? topCertifications.map((item) => `${item.title} (${item.description})`).join("; ")
        : `${snapshot.certificationOrganizations.join(", ")} certifications are available on the credentials page.`;

    return [
      "The portfolio includes verified certifications across frontend, React, backend, UI/UX, AI, security, and data topics.",
      certificationText,
      "Use the certifications page for filtering by organization, category, or search term.",
    ].join("\n\n");
  }

  if (normalized.includes("project") || normalized.includes("product") || normalized.includes("portfolio")) {
    const projectText =
      topProjects.length > 0
        ? topProjects.map((item) => `${item.title}: ${item.description}`).join("\n")
        : snapshot.projects
            .slice(0, 3)
            .map((item) => `${item.title}: ${item.categoryLabel}`)
            .join("\n");

    return [
      "The portfolio covers frontend projects, full-stack products, AI applications, and LMS work.",
      projectText,
      "The projects page supports category browsing, and I can also take you directly to a filtered view.",
    ].join("\n\n");
  }

  if (normalized.includes("skill") || normalized.includes("stack") || normalized.includes("frontend") || normalized.includes("ai")) {
    const skillText =
      topSkills.length > 0
        ? topSkills.map((item) => `${item.title}: ${item.description}`).join("\n")
        : snapshot.skills
            .slice(0, 4)
            .map((item) => `${item.title}: ${item.description}`)
            .join("\n");

    return [
      `${snapshot.owner.name} focuses on React/frontend engineering, UI/UX implementation, full-stack delivery, and AI features.`,
      skillText,
      topServices.length > 0
        ? `Related services: ${topServices.map((item) => item.title).join(", ")}.`
        : `Related services include ${snapshot.services.slice(0, 4).map((item) => item.title).join(", ")}.`,
    ].join("\n\n");
  }

  if (searchResults.length > 0) {
    return [
      `${snapshot.owner.name} is a ${snapshot.owner.roles.join(", ")} based in ${snapshot.owner.location}.`,
      "Most relevant portfolio matches:",
      searchResults.map((item) => `- ${item.title}: ${item.description}`).join("\n"),
      "I can also open the matching section or page for you.",
    ].join("\n\n");
  }

  return [
    `${snapshot.owner.name} is a full-stack, frontend, UI/UX, and AI engineer with production work across React, Next.js, Django, fintech, automation, and AI products.`,
    `Key strengths: ${snapshot.strengths.join(", ")}.`,
    "Ask about skills, services, projects, certifications, fintech work, AI architecture, or tell me where you want to go in the portfolio.",
  ].join("\n\n");
}

function isNavigationIntent(text: string) {
  return /\b(go to|take me|open|show me|navigate|scroll|redirect|bring me|view|see|find)\b/i.test(text);
}

function buildSectionReply(section: PortfolioSection) {
  return `Opening the ${section.label} section.`;
}

function buildProjectsReply(categoryId?: ProjectCategoryId, query?: string, projectTitle?: string) {
  if (projectTitle) {
    return `Opening the projects page and searching for ${projectTitle}.`;
  }

  if (categoryId && categoryId !== "all") {
    const categoryLabel =
      PROJECT_CATEGORY_OPTIONS.find((entry) => entry.id === categoryId)?.label ?? "matching projects";
    return query
      ? `Opening ${categoryLabel} and searching for ${query}.`
      : `Opening ${categoryLabel}.`;
  }

  return query ? `Opening the projects page and searching for ${query}.` : "Opening the projects page.";
}

function buildCertificationsReply(category?: string | null, organization?: string | null, query?: string) {
  if (category && organization) {
    return `Opening certifications filtered for ${organization} and ${category}.`;
  }

  if (category) {
    return `Opening certifications for ${category}.`;
  }

  if (organization) {
    return `Opening certifications from ${organization}.`;
  }

  return query
    ? `Opening the certifications page and searching for ${query}.`
    : "Opening the certifications page.";
}

export function resolveLocalPortfolioAction(
  message: string,
  state: PortfolioActionState,
): LocalActionResolution {
  const normalized = normalizeText(message);

  if (state && /\b(cancel|stop|never mind|ignore)\b/i.test(message)) {
    return {
      handled: true,
      reply: "Cancelled. I cleared the pending navigation request.",
      state: null,
    };
  }

  if (!state && !isNavigationIntent(message)) {
    const directSection = findSection(message);
    const directPage = findPage(message);
    if (!directSection && !directPage && !/\b(project|product|certification|certificate|resume|contact|home|email)\b/i.test(message)) {
      return { handled: false };
    }
  }

  if (normalized.includes("resume") || normalized.includes("cv")) {
    return {
      handled: true,
      reply: "Opening the resume in a new tab.",
      state: null,
      action: {
        type: "open_external",
        label: "Resume",
        url: snapshot.owner.resumePdf,
        target: "_blank",
      },
    };
  }

  if (/\b(email him|email abdullah|send email|mail him)\b/i.test(message)) {
    return {
      handled: true,
      reply: "Opening an email draft.",
      state: null,
      action: {
        type: "open_external",
        label: "Email",
        url: `mailto:${snapshot.owner.email}`,
        target: "_self",
      },
    };
  }

  if (normalized.includes("contact") || normalized.includes("hire")) {
    const section = PORTFOLIO_SECTIONS.find((entry) => entry.id === "contact");
    if (!section) return { handled: false };

    return {
      handled: true,
      reply: buildSectionReply(section),
      state: null,
      action: buildNavigateAction(section.label, section.pagePath, { hash: section.id }),
    };
  }

  if (normalized.includes("project") || normalized.includes("product") || /\b(build|built)\b/i.test(normalized)) {
    const project = findProject(message);
    const category = findProjectCategory(message);
    const search = project?.title ?? extractSearchPhrase(message);

    return {
      handled: true,
      reply: buildProjectsReply(category?.id, search, project?.title),
      state: null,
      action: buildNavigateAction("Projects", "/projects", {
        query: {
          ...(category ? { category: category.id } : {}),
          ...(search ? { q: search } : {}),
        },
      }),
    };
  }

  if (normalized.includes("certification") || normalized.includes("certificate") || normalized.includes("credential") || /\b(learn|certified)\b/i.test(normalized)) {
    const certification = findCertification(message);
    const category = findCertificationCategory(message);
    const organization = findCertificationOrganization(message);
    const search = certification?.name ?? extractSearchPhrase(message);

    return {
      handled: true,
      reply: buildCertificationsReply(category, organization, search),
      state: null,
      action: buildNavigateAction("Certifications", "/certifications", {
        query: {
          ...(category ? { category: category } : {}),
          ...(organization ? { org: organization } : {}),
          ...(search ? { q: search } : {}),
        },
      }),
    };
  }

  const page = findPage(message);
  if (page && page.id !== "home") {
    return {
      handled: true,
      reply: `Opening ${page.title}.`,
      state: null,
      action: buildNavigateAction(page.title, page.path),
    };
  }

  const section = findSection(message);
  if (section) {
    return {
      handled: true,
      reply: buildSectionReply(section),
      state: null,
      action: buildNavigateAction(section.label, section.pagePath, { hash: section.id }),
    };
  }

  if (normalized.includes("home")) {
    return {
      handled: true,
      reply: "Opening the home section.",
      state: null,
      action: buildNavigateAction("Home", "/", { hash: "home" }),
    };
  }

  if (state) {
    return {
      handled: true,
      reply: "I still need a target. Try a section like skills or contact, or a page like projects or certifications.",
      state,
    };
  }

  if (isNavigationIntent(message)) {
    return {
      handled: true,
      reply: "Tell me where you want to go: skills, products, services, contact, projects, certifications, or resume.",
      state: {
        operation: "navigate",
        status: "collecting",
        draft: {},
        summary: "Waiting for a concrete portfolio destination.",
      },
    };
  }

  return { handled: false };
}

export function buildActionExtractorPrompt(args: {
  message: string;
  history: ConversationTurn[];
  state: PortfolioActionState;
  scopeId?: string | null;
}) {
  return [
    "You are a strict navigation classifier for a portfolio website assistant.",
    "Your ONLY job is to detect when a visitor explicitly asks to GO SOMEWHERE or OPEN something.",
    "",
    "IMPORTANT RULES:",
    "- handled=true ONLY for explicit navigation like 'take me to projects', 'open certifications', 'go to contact', 'show me the skills section'.",
    "- handled=false for EVERYTHING ELSE: greetings, questions, compliments, general conversation, questions about skills/experience.",
    "- 'What are your skills?' -> handled=false (QUESTION, not navigation)",
    "- 'Show me Abdullah's projects' -> handled=true (explicit navigation)",
    "- 'Hi' or 'Hello' -> handled=false",
    "- 'Tell me about frontend experience' -> handled=false",
    "",
    "Return JSON only: {\"handled\": boolean, \"request\": string | null}",
    "If handled=true, set request to a short action like 'open projects' or 'go to contact'.",
    "If handled=false, set request to null.",
    "",
    "Current visitor path:",
    args.scopeId || "unknown",
    "Current state (JSON):",
    JSON.stringify(args.state),
    "Recent history (JSON):",
    JSON.stringify(args.history.slice(-4)),
    "Visitor message:",
    args.message,
  ].join("\n");
}
