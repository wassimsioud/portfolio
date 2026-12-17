import { projectFilters, projects } from "@/data/projects";
import { pick, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { ProjectCardData } from "@/components/projects/project-card";
import { ProjectGrid } from "@/components/projects/project-grid";
import { Section } from "@/components/ui/section";

export function Projects({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const t = dict.projects;

  // Resolve translations on the server; only the current language reaches the client.
  const cards: ProjectCardData[] = projects.map((p) => ({
    slug: p.slug,
    number: p.number,
    title: p.title,
    category: pick(p.category, lang),
    summary: pick(p.summary, lang),
    flow: p.flow,
    technologies: p.technologies,
    filters: p.filters,
    status: p.status,
    githubUrl: p.githubUrl,
    demoUrl: p.demoUrl,
  }));

  return (
    <Section id="projects" eyebrow={t.eyebrow} title={t.title} description={t.description}>
      <ProjectGrid
        projects={cards}
        filters={projectFilters.map((key) => ({ key, label: t.filters[key] }))}
        filtersLabel={t.filtersLabel}
        emptyLabel={t.empty}
        lang={lang}
        labels={{
          viewDetails: t.viewDetails,
          sourceCode: t.sourceCode,
          liveDemo: t.liveDemo,
          status: t.status,
        }}
      />
    </Section>
  );
}
