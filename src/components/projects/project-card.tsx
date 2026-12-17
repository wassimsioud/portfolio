import { ArrowRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import type { ProjectFilter, ProjectStatus } from "@/types";
import { GithubIcon } from "@/components/ui/brand-icons";
import { Pill, Tag } from "@/components/ui/tag";

/** Project data already resolved to one language (serializable for the client). */
export interface ProjectCardData {
  slug: string;
  number: string;
  title: string;
  category: string;
  summary: string;
  flow: string[];
  technologies: string[];
  filters: ProjectFilter[];
  status: ProjectStatus;
  githubUrl?: string;
  demoUrl?: string;
}

export interface ProjectCardLabels {
  viewDetails: string;
  sourceCode: string;
  liveDemo: string;
  status: Record<ProjectStatus, string>;
}

export const STATUS_TONE = {
  "public-repo": "cyan",
  "private-repo": "neutral",
  "in-progress": "amber",
} as const;

/** Card header: the project's actual processing flow instead of a stock image. */
function FlowStrip({ steps }: { steps: string[] }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex min-h-[88px] items-center overflow-hidden border-b border-border bg-surface-2/50 px-5"
    >
      <div className="bg-grid absolute inset-0 opacity-70" />
      <ol className="relative flex flex-wrap items-center gap-y-2 font-mono text-[11px] text-muted">
        {steps.map((step, i) => (
          <li key={step} className="flex items-center">
            <span
              className={
                i === steps.length - 1
                  ? "rounded-md border border-cyan/35 bg-cyan/10 px-2 py-1 text-cyan-text"
                  : "rounded-md border border-border-strong bg-surface px-2 py-1"
              }
            >
              {step}
            </span>
            {i < steps.length - 1 ? (
              <span className="mx-1.5 h-px w-3 bg-gradient-to-r from-indigo/70 to-cyan/70" />
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ProjectCard({
  project,
  labels,
  lang,
}: {
  project: ProjectCardData;
  labels: ProjectCardLabels;
  lang: string;
}) {
  const detailsHref = `/${lang}/projects/${project.slug}`;

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-indigo/40 hover:shadow-[0_18px_50px_-24px_color-mix(in_srgb,var(--indigo)_45%,transparent)]">
      <FlowStrip steps={project.flow} />

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs text-subtle">
            <span className="text-indigo-text">{project.number}</span> · {project.category}
          </p>
          <Pill tone={STATUS_TONE[project.status]}>{labels.status[project.status]}</Pill>
        </div>

        <h3 className="mt-3 text-lg leading-snug font-semibold text-fg">
          {/* The whole card is clickable via this stretched link. */}
          <Link href={detailsHref} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-[14.5px] leading-relaxed text-pretty text-muted">{project.summary}</p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 6).map((tech) => (
            <li key={tech}>
              <Tag>{tech}</Tag>
            </li>
          ))}
          {project.technologies.length > 6 ? (
            <li>
              <Tag>+{project.technologies.length - 6}</Tag>
            </li>
          ) : null}
        </ul>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6 text-sm">
          <span className="inline-flex items-center gap-1.5 font-medium text-indigo-text">
            {labels.viewDetails}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
          {/* Above the stretched link so they stay independently clickable. */}
          <div className="relative z-10 flex items-center gap-1">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${labels.sourceCode} — ${project.title}`}
                title={labels.sourceCode}
                className="inline-flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                <GithubIcon className="size-[18px]" />
              </a>
            ) : null}
            {project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${labels.liveDemo} — ${project.title}`}
                title={labels.liveDemo}
                className="inline-flex size-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-2 hover:text-fg"
              >
                <ExternalLink className="size-[18px]" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
