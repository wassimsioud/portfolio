import type { Dictionary } from "./en";

/** French UI strings. Technology names and acronyms stay in English. */
const fr: Dictionary = {
  meta: {
    title: "Wassim Sioud — Ingénieur IA & étudiant en Data Science",
    description:
      "Portfolio de Wassim Sioud, élève ingénieur en Data Science et Intelligence Artificielle. Projets en IA générative, RAG, MCP, Machine Learning, NLP et data engineering. Disponible pour un stage PFE en 2027.",
    projectTitleSuffix: "Projet de Wassim Sioud",
  },
  nav: {
    home: "Accueil",
    about: "À propos",
    skills: "Compétences",
    projects: "Projets",
    education: "Formation",
    contact: "Contact",
    downloadCv: "Télécharger le CV",
    cvUnavailable: "CV bientôt disponible",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    mainNavigation: "Navigation principale",
    skipToContent: "Aller au contenu",
  },
  theme: {
    toggle: "Changer le thème",
    light: "Passer au thème clair",
    dark: "Passer au thème sombre",
  },
  language: {
    label: "Langue",
    switchTo: "Switch to English",
  },
  hero: {
    eyebrow: "Disponible pour un PFE 2027 · Data & IA",
    greeting: "Bonjour, je suis Wassim Sioud.",
    headline: {
      lead: "Ingénieur IA",
      rest: "concevant des systèmes intelligents fondés sur les données.",
    },
    description:
      "Élève ingénieur spécialisé en Data Science et Intelligence Artificielle, je suis passionné par la création d'applications intelligentes qui s'appuient sur le Machine Learning, l'IA générative, le NLP et les technologies modernes de data engineering.",
    facts: [
      "Basé en Tunisie",
      "Ouvert aux opportunités internationales",
      "Disponible pour un stage de fin d'études en 2027",
    ],
    primaryCta: "Découvrir mes projets",
    secondaryCta: "Télécharger mon CV",
    tertiaryCta: "Me contacter",
    visualCaption: "Pipeline de génération augmentée par la recherche (RAG)",
    visualStages: ["Documents", "Embeddings", "Recherche", "LLM", "Réponse"],
  },
  about: {
    eyebrow: "À propos",
    title: "À propos de moi",
    tagline: "Concevoir des systèmes intelligents qui transforment les données en solutions concrètes.",
    paragraphs: [
      "Je suis élève ingénieur spécialisé en Data Science et Intelligence Artificielle, avec une formation initiale en Technologies de l'Informatique, Multimédia et Développement Web.",
      "Mon parcours associe génie logiciel, traitement de données et intelligence artificielle. J'ai travaillé sur des projets de développement d'applications web, d'OCR, d'entrepôts de données, de pipelines ETL, de Machine Learning et d'IA générative.",
      "Je m'intéresse particulièrement aux solutions d'IA concrètes : la génération augmentée par la recherche (RAG), les systèmes d'IA agentiques, l'automatisation intelligente et les applications pilotées par les données.",
      "Mon objectif est de devenir un ingénieur IA capable de concevoir, développer et déployer des systèmes intelligents qui résolvent des problèmes réels.",
    ],
    cards: {
      field: { label: "Domaine", value: "Data Science & Intelligence Artificielle" },
      education: { label: "Formation", value: "Cycle ingénieur" },
      location: { label: "Localisation", value: "Tunisie" },
      objective: { label: "Objectif professionnel", value: "Ingénieur IA / ML" },
    },
    mobility: "Ouvert à la mobilité et aux opportunités internationales.",
  },
  skills: {
    eyebrow: "Expertise technique",
    title: "Mes outils de travail",
    description:
      "Regroupées par compétence d'ingénierie. Les technologies listées ont été utilisées en projet ou en formation — sans niveaux de maîtrise inventés.",
  },
  projects: {
    eyebrow: "Projets phares",
    title: "Ce que j'ai réalisé",
    description:
      "Chaque projet précise ce qui est implémenté, ce qui a été exploré et où le code peut être consulté.",
    filtersLabel: "Filtrer les projets par catégorie",
    filters: {
      all: "Tous les projets",
      ai: "Intelligence Artificielle",
      genai: "IA générative",
      data: "Data Engineering",
      web: "Développement Web",
    },
    empty: "Aucun projet dans cette catégorie pour le moment.",
    viewDetails: "Voir l'étude de cas",
    sourceCode: "Code source",
    liveDemo: "Démo en ligne",
    status: {
      "public-repo": "Dépôt public",
      "private-repo": "Code non public",
      "in-progress": "Concept · en cours",
    },
  },
  projectPage: {
    back: "Retour aux projets",
    overview: "Présentation",
    problem: "Problématique",
    objectives: "Objectifs",
    architecture: "Architecture technique",
    technologies: "Technologies utilisées",
    implementation: "Détails d'implémentation",
    implemented: "Implémenté",
    explored: "Exploré en formation (non présent dans ce code)",
    future: "Évolutions prévues (non implémentées)",
    challenges: "Difficultés rencontrées",
    results: "Résultats",
    links: "Liens",
    evidence: "Sources vérifiables",
    noRepository: "Le code source de ce projet n'est pas public.",
    noDemo: "Aucune démo publique n'est déployée.",
    related: "Projet associé",
    category: "Catégorie",
    status: "Statut",
    tableOfContents: "Sur cette page",
  },
  education: {
    eyebrow: "Formation",
    title: "Parcours académique",
    languagesTitle: "Langues",
  },
  achievements: {
    eyebrow: "Impact & réalisations",
    title: "Impact & réalisations",
    moreSoon: "D'autres réalisations seront ajoutées une fois documentées.",
  },
  contact: {
    eyebrow: "Contact",
    title: "Construisons quelque chose d'intelligent.",
    description:
      "Je suis toujours intéressé par les projets d'IA, les opportunités d'ingénierie et les idées innovantes. N'hésitez pas à me contacter.",
    emailLabel: "E-mail",
    copyEmail: "Copier l'adresse e-mail",
    copied: "Copié",
    form: {
      name: "Nom complet",
      email: "E-mail",
      subject: "Objet",
      message: "Message",
      namePlaceholder: "Votre nom",
      emailPlaceholder: "vous@entreprise.com",
      subjectPlaceholder: "Stage PFE, projet IA, collaboration…",
      messagePlaceholder: "Parlez-moi du poste ou du projet.",
      submit: "Envoyer le message",
      sending: "Envoi…",
      success: "Merci — votre message a bien été envoyé. Je vous répondrai dès que possible.",
      privacy: "Vos informations servent uniquement à vous répondre.",
      errors: {
        nameRequired: "Veuillez indiquer votre nom (2 à 100 caractères).",
        emailInvalid: "Veuillez saisir une adresse e-mail valide.",
        subjectRequired: "Veuillez indiquer un objet (3 à 150 caractères).",
        messageRequired: "Veuillez écrire un message (10 à 5000 caractères).",
        rateLimited: "Trop de messages en peu de temps. Veuillez réessayer plus tard.",
        notConfigured:
          "Le formulaire n'est pas encore configuré. Écrivez-moi directement par e-mail.",
        generic:
          "Le message n'a pas pu être envoyé. Réessayez ou écrivez-moi directement par e-mail.",
      },
    },
  },
  footer: {
    tagline: "Wassim Sioud — Ingénieur IA & étudiant en Data Science.",
    quickLinks: "Liens rapides",
    social: "Ailleurs",
    rights: "© 2026 Wassim Sioud. Tous droits réservés.",
    backToTop: "Haut de page",
  },
  notFound: {
    title: "Page introuvable",
    description: "La page que vous cherchez n'existe pas ou a été déplacée.",
    back: "Retour à l'accueil",
  },
};

export default fr;
