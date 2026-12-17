/**
 * English UI strings (default locale).
 * The French dictionary is typed against this object, so a missing key
 * is a TypeScript error. Technology names are never translated.
 */
const en = {
  meta: {
    title: "Wassim Sioud — AI Engineer & Data Science Student",
    description:
      "Portfolio of Wassim Sioud, engineering student in Data Science & AI. Generative AI, RAG, MCP, Machine Learning, NLP and data engineering projects. Available for a PFE internship in 2027.",
    projectTitleSuffix: "Project by Wassim Sioud",
  },
  nav: {
    home: "Home",
    about: "About",
    skills: "Skills",
    projects: "Projects",
    education: "Education",
    contact: "Contact",
    downloadCv: "Download CV",
    cvUnavailable: "CV available soon",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNavigation: "Main navigation",
    skipToContent: "Skip to content",
  },
  theme: {
    toggle: "Toggle colour theme",
    light: "Switch to light theme",
    dark: "Switch to dark theme",
  },
  language: {
    label: "Language",
    switchTo: "Passer en français",
  },
  hero: {
    eyebrow: "Available for PFE 2027 · Data & AI",
    greeting: "Hi, I'm Wassim Sioud.",
    headline: {
      lead: "AI Engineer",
      rest: "building intelligent and data-driven systems.",
    },
    description:
      "I'm an engineering student specializing in Data Science and Artificial Intelligence, passionate about building intelligent applications using Machine Learning, Generative AI, NLP, and modern data engineering technologies.",
    facts: [
      "Based in Tunisia",
      "Open to international opportunities",
      "Available for a 2027 final-year internship",
    ],
    primaryCta: "Explore My Projects",
    secondaryCta: "Download My CV",
    tertiaryCta: "Let's Connect",
    visualCaption: "Retrieval-augmented generation pipeline",
    visualStages: ["Documents", "Embeddings", "Retrieval", "LLM", "Answer"],
  },
  about: {
    eyebrow: "About",
    title: "About Me",
    tagline: "Building intelligent systems that turn data into actionable solutions.",
    paragraphs: [
      "I'm an engineering student specializing in Data Science and Artificial Intelligence, with a background in Information Technology, Multimedia, and Web Development.",
      "My technical journey combines software engineering, data processing, and artificial intelligence. I've worked on projects involving web application development, OCR, data warehousing, ETL pipelines, Machine Learning, and Generative AI.",
      "I'm particularly interested in building practical AI solutions, including Retrieval-Augmented Generation (RAG), Agentic AI systems, intelligent automation, and data-driven applications.",
      "My objective is to become an AI Engineer capable of designing, developing, and deploying intelligent systems that solve real-world problems.",
    ],
    cards: {
      field: { label: "Field", value: "Data Science & Artificial Intelligence" },
      education: { label: "Education", value: "Engineering studies" },
      location: { label: "Location", value: "Tunisia" },
      objective: { label: "Career objective", value: "AI Engineer / ML Engineer" },
    },
    mobility: "Open to relocation and international opportunities.",
  },
  skills: {
    eyebrow: "Technical expertise",
    title: "What I work with",
    description:
      "Grouped by engineering capability. Listed technologies are ones I have used in projects or coursework — no invented proficiency scores.",
  },
  projects: {
    eyebrow: "Featured projects",
    title: "What I have built",
    description:
      "Each project states what is implemented, what was explored, and where the source can be checked.",
    filtersLabel: "Filter projects by category",
    filters: {
      all: "All Projects",
      ai: "Artificial Intelligence",
      genai: "Generative AI",
      data: "Data Engineering",
      web: "Web Development",
    },
    empty: "No project in this category yet.",
    viewDetails: "View case study",
    sourceCode: "Source code",
    liveDemo: "Live demo",
    status: {
      "public-repo": "Public repository",
      "private-repo": "Source not public",
      "in-progress": "Concept · in progress",
    },
  },
  projectPage: {
    back: "Back to projects",
    overview: "Overview",
    problem: "Problem statement",
    objectives: "Objectives",
    architecture: "Technical architecture",
    technologies: "Technologies used",
    implementation: "Implementation details",
    implemented: "Implemented",
    explored: "Explored academically (not shown in this codebase)",
    future: "Future extensions (not implemented)",
    challenges: "Challenges encountered",
    results: "Results and achievements",
    links: "Links",
    evidence: "Evidence",
    noRepository: "The source code of this project is not publicly available.",
    noDemo: "No public demo is deployed.",
    related: "Related project",
    category: "Category",
    status: "Status",
    tableOfContents: "On this page",
  },
  education: {
    eyebrow: "Education",
    title: "Academic path",
    languagesTitle: "Languages",
  },
  achievements: {
    eyebrow: "Impact & Achievements",
    title: "Impact & Achievements",
    moreSoon: "Further achievements will be added as they are documented.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Let's Build Something Intelligent.",
    description:
      "I'm always interested in discussing AI projects, engineering opportunities, and innovative ideas. Feel free to reach out.",
    emailLabel: "Email",
    copyEmail: "Copy email address",
    copied: "Copied",
    form: {
      name: "Full name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      namePlaceholder: "Your name",
      emailPlaceholder: "you@company.com",
      subjectPlaceholder: "PFE internship, AI project, collaboration…",
      messagePlaceholder: "Tell me about the role or the project.",
      submit: "Send message",
      sending: "Sending…",
      success: "Thank you — your message has been sent. I'll reply as soon as possible.",
      privacy: "Your details are only used to reply to your message.",
      errors: {
        nameRequired: "Please enter your name (2–100 characters).",
        emailInvalid: "Please enter a valid email address.",
        subjectRequired: "Please enter a subject (3–150 characters).",
        messageRequired: "Please write a message (10–5000 characters).",
        rateLimited: "Too many messages in a short time. Please try again later.",
        notConfigured:
          "The contact form is not configured yet. Please email me directly.",
        generic: "Your message could not be sent. Please try again or email me directly.",
      },
    },
  },
  footer: {
    tagline: "Wassim Sioud — AI Engineer & Data Science Student.",
    quickLinks: "Quick links",
    social: "Elsewhere",
    rights: "© 2026 Wassim Sioud. All rights reserved.",
    backToTop: "Back to top",
  },
  notFound: {
    title: "Page not found",
    description: "The page you are looking for does not exist or has moved.",
    back: "Back to home",
  },
};

export type Dictionary = typeof en;

export default en;
