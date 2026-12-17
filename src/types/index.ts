import type { Localized } from "@/i18n/config";

/* ------------------------------------------------------------------ */
/* Projects                                                            */
/* ------------------------------------------------------------------ */

/** Keys used by the project filter bar. */
export type ProjectFilter = "ai" | "genai" | "data" | "web";

/**
 * How much of the project can be verified publicly.
 * - `public-repo`: source code is in a public GitHub repository.
 * - `private-repo`: built, but the source is not publicly available.
 * - `in-progress`: concept / prototype, not a finished application.
 */
export type ProjectStatus = "public-repo" | "private-repo" | "in-progress";

export interface ArchitectureNode {
  /** Short technical name, not translated (e.g. "Spring AI ChatClient"). */
  name: string;
  detail: Localized;
}

export interface ArchitectureStage {
  label: Localized;
  nodes: ArchitectureNode[];
}

export interface Project {
  slug: string;
  number: string;
  title: string;
  category: Localized;
  filters: ProjectFilter[];
  status: ProjectStatus;
  summary: Localized;
  /** Short pipeline shown on the card visual (technical terms, not translated). */
  flow: string[];
  technologies: string[];
  githubUrl?: string;
  demoUrl?: string;

  overview: Localized;
  problem: Localized;
  objectives: Localized<string[]>;
  architecture: {
    intro: Localized;
    stages: ArchitectureStage[];
  };
  implementation: Localized<string[]>;
  challenges: Localized<string[]>;
  results: Localized<string[]>;
  /** Concepts studied academically but not demonstrated in the code. */
  explored?: Localized<string[]>;
  /** Planned work, explicitly not implemented. */
  future?: Localized<string[]>;
  /** Optional note on where the evidence for this project comes from. */
  evidence?: Localized;
  relatedSlugs?: string[];
}

/* ------------------------------------------------------------------ */
/* Skills                                                              */
/* ------------------------------------------------------------------ */

export type SkillIcon =
  | "code"
  | "brain"
  | "sparkles"
  | "database"
  | "globe"
  | "wrench";

export interface SkillItem {
  name: string;
  /** Optional qualifier shown next to the name, e.g. "basic knowledge". */
  note?: Localized;
}

export interface SkillCategory {
  id: string;
  icon: SkillIcon;
  title: Localized;
  capability: Localized;
  items: SkillItem[];
}

/* ------------------------------------------------------------------ */
/* Education, languages, achievements                                  */
/* ------------------------------------------------------------------ */

export interface EducationEntry {
  id: string;
  title: Localized;
  field?: Localized;
  institution?: string;
  /** Leave undefined unless the dates are verified. */
  period?: string;
  status?: Localized;
}

export interface SpokenLanguage {
  name: Localized;
  level: string;
  certificate: string;
}

export interface Achievement {
  id: string;
  metric: string;
  label: Localized;
  description: Localized;
  context: Localized;
  /** Slug of the project the figure comes from, once documented. */
  projectSlug?: string;
}
