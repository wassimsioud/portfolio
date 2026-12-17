import type { Achievement } from "@/types";

/**
 * Verified achievements only.
 * TODO: when the case study behind the 80% figure is documented, add it as a
 * project in `projects.ts` and set `projectSlug` here so the card links to it.
 */
export const achievements: Achievement[] = [
  {
    id: "automation-80",
    metric: "80%",
    label: {
      en: "Reduction in processing time",
      fr: "De temps de traitement en moins",
    },
    description: {
      en: "Reduction in processing time through AI-powered automation.",
      fr: "Réduction du temps de traitement grâce à une automatisation fondée sur l'IA.",
    },
    context: {
      en: "Automated a manual analysis process by transforming it into an AI-based system, reducing processing time by approximately 80%. The figure applies to this one process only, not to the other projects on this site.",
      fr: "Automatisation d'un processus d'analyse manuel transformé en système fondé sur l'IA, réduisant le temps de traitement d'environ 80 %. Ce chiffre concerne uniquement ce processus, et non les autres projets présentés ici.",
    },
  },
];
