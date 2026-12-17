import type { Metadata } from "next";
import { site } from "@/data/site";
import { defaultLocale, locales, type Locale } from "@/i18n/config";

/**
 * hreflang alternates + canonical for a locale-independent path
 * (e.g. "" for home, "/projects/oxyclubs").
 */
export function alternatesFor(lang: Locale, path = ""): Metadata["alternates"] {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = `/${l}${path}`;
  languages["x-default"] = `/${defaultLocale}${path}`;
  return { canonical: `/${lang}${path}`, languages };
}

export const ogLocale: Record<Locale, string> = { en: "en_US", fr: "fr_FR" };

/** schema.org Person, rendered as JSON-LD on the home page. */
export function personJsonLd(lang: Locale, description: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    url: `${site.url}/${lang}`,
    jobTitle: site.jobTitle,
    description,
    email: `mailto:${site.email}`,
    address: { "@type": "PostalAddress", addressCountry: "TN" },
    sameAs: [site.githubUrl, site.linkedinUrl],
    knowsAbout: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Retrieval-Augmented Generation",
      "Natural Language Processing",
      "Data Engineering",
    ],
    knowsLanguage: ["fr", "en"],
    alumniOf: { "@type": "CollegeOrUniversity", name: "ISET Mahdia" },
  };
}

/** Escape `<` so the JSON cannot close the surrounding <script> tag. */
export function jsonLdString(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
