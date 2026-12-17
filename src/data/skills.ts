import type { SkillCategory } from "@/types";

/**
 * Skills grouped by engineering capability.
 * Only technologies backed by projects or coursework are listed; there are
 * deliberately no percentage bars or self-assigned proficiency levels.
 * Spring Boot, Spring AI and Ollama are verified in the gestion-catalogue
 * repository.
 */
export const skillCategories: SkillCategory[] = [
  {
    id: "genai",
    icon: "sparkles",
    title: { en: "Generative AI & Agentic Systems", fr: "IA générative & systèmes agentiques" },
    capability: {
      en: "Grounding LLMs in documents and connecting them to tools.",
      fr: "Ancrer les LLM dans des documents et les connecter à des outils.",
    },
    items: [
      { name: "RAG" },
      { name: "Agentic RAG" },
      { name: "Model Context Protocol (MCP)" },
      { name: "LangChain" },
      { name: "LangGraph" },
      { name: "Spring AI" },
      { name: "Embeddings" },
      { name: "Vector Search" },
      { name: "AI Agents" },
      { name: "Prompt Engineering" },
      { name: "Ollama" },
    ],
  },
  {
    id: "ml",
    icon: "brain",
    title: { en: "Artificial Intelligence & Machine Learning", fr: "Intelligence Artificielle & Machine Learning" },
    capability: {
      en: "Training, evaluating and applying models to structured and text data.",
      fr: "Entraîner, évaluer et appliquer des modèles sur des données structurées et textuelles.",
    },
    items: [
      { name: "Machine Learning" },
      { name: "Scikit-learn" },
      { name: "TensorFlow" },
      { name: "Transformers" },
      { name: "NLP" },
      { name: "LLMs" },
      { name: "Pandas" },
      { name: "NumPy" },
      { name: "Matplotlib" },
    ],
  },
  {
    id: "data",
    icon: "database",
    title: { en: "Data Engineering", fr: "Data Engineering" },
    capability: {
      en: "Moving raw data into clean, analytics-ready models.",
      fr: "Transformer des données brutes en modèles propres et prêts pour l'analyse.",
    },
    items: [
      { name: "ETL Pipelines" },
      { name: "Data Warehousing" },
      { name: "Bronze / Silver / Gold" },
      { name: "PostgreSQL" },
      { name: "SQL" },
      { name: "pygrametl" },
      { name: "Kafka", note: { en: "basic knowledge", fr: "notions" } },
    ],
  },
  {
    id: "languages",
    icon: "code",
    title: { en: "Programming Languages", fr: "Langages de programmation" },
    capability: {
      en: "Python for AI and data work; Java, C/C++ and JavaScript for software.",
      fr: "Python pour l'IA et la data ; Java, C/C++ et JavaScript pour le logiciel.",
    },
    items: [
      { name: "Python" },
      { name: "SQL" },
      { name: "Java" },
      { name: "JavaScript" },
      { name: "C" },
      { name: "C++" },
      { name: "R" },
    ],
  },
  {
    id: "web",
    icon: "globe",
    title: { en: "Web & Backend Development", fr: "Développement web & backend" },
    capability: {
      en: "REST APIs and web interfaces that expose models and data to users.",
      fr: "API REST et interfaces web qui mettent modèles et données à disposition des utilisateurs.",
    },
    items: [
      { name: "React" },
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "Django" },
      { name: "Spring Boot" },
      { name: "Symfony" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "tools",
    icon: "wrench",
    title: { en: "Tools & Platforms", fr: "Outils & plateformes" },
    capability: {
      en: "Versioning, containers, cloud and team workflow.",
      fr: "Versionnage, conteneurs, cloud et travail en équipe.",
    },
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Docker" },
      { name: "Google Cloud Platform" },
      { name: "Jira" },
      { name: "VS Code" },
      { name: "PyCharm" },
      { name: "IntelliJ IDEA" },
    ],
  },
];
