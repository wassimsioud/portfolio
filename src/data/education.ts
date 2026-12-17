import type { EducationEntry, SpokenLanguage } from "@/types";

/**
 * Education timeline, most recent first.
 * Dates and institutions are shown only when verified.
 * TODO: add the engineering school name and dates for the first entry once
 * confirmed (left blank on purpose rather than guessed).
 */
export const education: EducationEntry[] = [
  {
    id: "engineering",
    title: { en: "Engineering Degree", fr: "Diplôme d'ingénieur" },
    field: {
      en: "Data Science & Artificial Intelligence",
      fr: "Data Science & Intelligence Artificielle",
    },
    status: { en: "Engineering student · PFE in 2027", fr: "Élève ingénieur · PFE en 2027" },
  },
  {
    id: "bachelor",
    title: {
      en: "Bachelor's Degree in Information Technology",
      fr: "Licence en Technologies de l'Informatique",
    },
    field: {
      en: "Specialization: Multimedia & Web Development",
      fr: "Spécialité : Multimédia et Développement Web",
    },
    institution: "ISET Mahdia",
    period: "2020 – 2023",
  },
  {
    id: "baccalaureate",
    title: { en: "Baccalaureate", fr: "Baccalauréat" },
    field: { en: "Technical section", fr: "Section technique" },
    institution: "Lycée Technique Ibn Sina, Mahdia",
  },
];

export const spokenLanguages: SpokenLanguage[] = [
  { name: { en: "French", fr: "Français" }, level: "B2", certificate: "DELF B2" },
  { name: { en: "English", fr: "Anglais" }, level: "B1", certificate: "EF SET B1" },
];
