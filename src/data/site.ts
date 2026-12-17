/**
 * Identity and contact information used across the site.
 * Update here only — components read from this file.
 */
export const site = {
  name: "Wassim Sioud",
  initials: "WS",
  jobTitle: "AI Engineer & Data Science Student",
  tagline: "Building intelligent systems that turn data into actionable solutions.",
  email: "wassim.sioud@polytechnicien.tn",
  githubUrl: "https://github.com/wassimsioud",
  linkedinUrl: "https://linkedin.com/in/wassimsioud",
  location: "Tunisia",
  /**
   * Public URL of the deployed site. Set NEXT_PUBLIC_SITE_URL in the
   * environment (e.g. on Vercel) once the custom domain is configured.
   */
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
  /** Drop the real PDF at this path in /public; the buttons enable automatically. */
  cvPath: "/cv/wassim-sioud-cv.pdf",
} as const;

/** Section ids of the single-page layout, in display order. */
export const sectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "achievements",
  "contact",
] as const;

export type SectionId = (typeof sectionIds)[number];

/** Sections shown in the navigation bar (achievements is reachable by scrolling). */
export const navSectionIds = [
  "home",
  "about",
  "skills",
  "projects",
  "education",
  "contact",
] as const satisfies readonly SectionId[];
