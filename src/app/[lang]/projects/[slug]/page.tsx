import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/projects/project-details";
import { getProject, projects } from "@/data/projects";
import { site } from "@/data/site";
import { hasLocale, locales, pick } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { alternatesFor, jsonLdString, ogLocale } from "@/lib/seo";

export function generateStaticParams() {
  return locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/projects/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) return {};
  const description = pick(project.summary, lang);

  return {
    title: project.title,
    description,
    alternates: alternatesFor(lang, `/projects/${slug}`),
    openGraph: {
      type: "article",
      title: `${project.title} — ${site.name}`,
      description,
      locale: ogLocale[lang],
      url: `/${lang}/projects/${slug}`,
    },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/projects/[slug]">) {
  const { lang, slug } = await params;
  const project = getProject(slug);
  if (!hasLocale(lang) || !project) notFound();
  const dict = await getDictionary(lang);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: pick(project.summary, lang),
    inLanguage: lang,
    url: `${site.url}/${lang}/projects/${slug}`,
    author: { "@type": "Person", name: site.name, url: `${site.url}/${lang}` },
    keywords: project.technologies.join(", "),
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }} />
      <ProjectDetails project={project} lang={lang} dict={dict} />
    </>
  );
}
