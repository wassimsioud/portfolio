import { ArrowLeft, ArrowRight, Check, CircleDashed, ExternalLink, FlaskConical, Info, Lock } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { getProject } from "@/data/projects";
import { pick, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { Project } from "@/types";
import { buttonClasses } from "@/components/ui/button";
import { GithubIcon } from "@/components/ui/brand-icons";
import { Container } from "@/components/ui/section";
import { Pill, Tag } from "@/components/ui/tag";
import { ArchitectureDiagram } from "./architecture-diagram";
import { STATUS_TONE } from "./project-card";

interface ProjectDetailsProps {
  project: Project;
  lang: Locale;
  dict: Dictionary;
}

function Block({ id, index, title, children }: { id: string; index: number; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-border pt-10">
      <h2 id={`${id}-title`} className="flex items-baseline gap-3 text-xl font-semibold tracking-tight text-fg">
        <span className="font-mono text-sm text-indigo-text">{String(index).padStart(2, "0")}</span>
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function BulletList({ items, icon = "dot" }: { items: string[]; icon?: "dot" | "check" | "flask" | "dashed" }) {
  const Icon = icon === "check" ? Check : icon === "flask" ? FlaskConical : icon === "dashed" ? CircleDashed : null;
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted">
          {Icon ? (
            <Icon className="mt-1 size-4 shrink-0 text-cyan-text" aria-hidden="true" />
          ) : (
            <span className="mt-[0.6rem] size-1.5 shrink-0 rounded-full bg-indigo" aria-hidden="true" />
          )}
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetails({ project, lang, dict }: ProjectDetailsProps) {
  const t = dict.projectPage;
  const p = project;
  const explored = p.explored ? pick(p.explored, lang) : undefined;
  const future = p.future ? pick(p.future, lang) : undefined;
  const related = (p.relatedSlugs ?? []).map(getProject).filter((r): r is Project => Boolean(r));

  const blocks = [
    { id: "overview", title: t.overview },
    { id: "problem", title: t.problem },
    { id: "objectives", title: t.objectives },
    { id: "architecture", title: t.architecture },
    { id: "technologies", title: t.technologies },
    { id: "implementation", title: t.implementation },
    { id: "challenges", title: t.challenges },
    { id: "results", title: t.results },
    { id: "links", title: t.links },
  ] as const;
  const n = (id: (typeof blocks)[number]["id"]) => blocks.findIndex((b) => b.id === id) + 1;
  const title = (id: (typeof blocks)[number]["id"]) => blocks[n(id) - 1].title;

  return (
    <article className="pt-28 pb-24 sm:pt-32">
      <Container>
        <Link
          href={`/${lang}#projects`}
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          {t.back}
        </Link>

        {/* Header */}
        <header className="mt-8 max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <p className="font-mono text-xs text-subtle">
              <span className="text-indigo-text">{p.number}</span> · {pick(p.category, lang)}
            </p>
            <Pill tone={STATUS_TONE[p.status]}>{dict.projects.status[p.status]}</Pill>
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-fg sm:text-5xl">{p.title}</h1>
          <p className="mt-5 text-lg leading-relaxed text-pretty text-muted">{pick(p.summary, lang)}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            {p.githubUrl ? (
              <a href={p.githubUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("primary", "md")}>
                <GithubIcon className="size-4" />
                {dict.projects.sourceCode}
              </a>
            ) : null}
            {p.demoUrl ? (
              <a href={p.demoUrl} target="_blank" rel="noopener noreferrer" className={buttonClasses("secondary", "md")}>
                <ExternalLink className="size-4" aria-hidden="true" />
                {dict.projects.liveDemo}
              </a>
            ) : null}
          </div>
        </header>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_260px] lg:gap-16">
          {/* Main content */}
          <div className="min-w-0 space-y-10">
            <Block id="overview" index={n("overview")} title={title("overview")}>
              <p className="text-[15px] leading-relaxed text-pretty text-muted">{pick(p.overview, lang)}</p>
              {p.evidence ? (
                <p className="mt-5 flex gap-3 rounded-xl border border-cyan/25 bg-cyan/5 p-4 text-sm leading-relaxed text-fg">
                  <Info className="mt-0.5 size-4 shrink-0 text-cyan-text" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold">{t.evidence}: </strong>
                    {pick(p.evidence, lang)}
                  </span>
                </p>
              ) : null}
            </Block>

            <Block id="problem" index={n("problem")} title={title("problem")}>
              <p className="text-[15px] leading-relaxed text-pretty text-muted">{pick(p.problem, lang)}</p>
            </Block>

            <Block id="objectives" index={n("objectives")} title={title("objectives")}>
              <BulletList items={pick(p.objectives, lang)} />
            </Block>

            <Block id="architecture" index={n("architecture")} title={title("architecture")}>
              <p className="mb-6 text-[15px] leading-relaxed text-pretty text-muted">
                {pick(p.architecture.intro, lang)}
              </p>
              <ArchitectureDiagram stages={p.architecture.stages} lang={lang} />
            </Block>

            <Block id="technologies" index={n("technologies")} title={title("technologies")}>
              <ul className="flex flex-wrap gap-2">
                {p.technologies.map((tech) => (
                  <li key={tech}>
                    <Tag className="px-2.5 py-1 text-xs">{tech}</Tag>
                  </li>
                ))}
              </ul>
            </Block>

            <Block id="implementation" index={n("implementation")} title={title("implementation")}>
              <h3 className="mb-4 text-sm font-semibold text-fg">{t.implemented}</h3>
              <BulletList items={pick(p.implementation, lang)} icon="check" />
              {explored ? (
                <div className="mt-8 rounded-xl border border-border bg-surface p-5">
                  <h3 className="mb-4 text-sm font-semibold text-fg">{t.explored}</h3>
                  <BulletList items={explored} icon="flask" />
                </div>
              ) : null}
              {future ? (
                <div className="mt-8 rounded-xl border border-dashed border-amber-500/40 bg-amber-500/5 p-5">
                  <h3 className="mb-4 text-sm font-semibold text-fg">{t.future}</h3>
                  <BulletList items={future} icon="dashed" />
                </div>
              ) : null}
            </Block>

            <Block id="challenges" index={n("challenges")} title={title("challenges")}>
              <BulletList items={pick(p.challenges, lang)} />
            </Block>

            <Block id="results" index={n("results")} title={title("results")}>
              <BulletList items={pick(p.results, lang)} />
            </Block>

            <Block id="links" index={n("links")} title={title("links")}>
              <ul className="space-y-3 text-[15px]">
                <li className="flex items-center gap-3">
                  {p.githubUrl ? (
                    <>
                      <GithubIcon className="size-4 shrink-0 text-fg" />
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-indigo-text hover:underline"
                      >
                        {p.githubUrl.replace("https://", "")}
                      </a>
                    </>
                  ) : (
                    <>
                      <Lock className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                      <span className="text-muted">{t.noRepository}</span>
                    </>
                  )}
                </li>
                <li className="flex items-center gap-3">
                  {p.demoUrl ? (
                    <>
                      <ExternalLink className="size-4 shrink-0 text-fg" aria-hidden="true" />
                      <a
                        href={p.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all text-indigo-text hover:underline"
                      >
                        {p.demoUrl.replace("https://", "")}
                      </a>
                    </>
                  ) : (
                    <>
                      <CircleDashed className="size-4 shrink-0 text-subtle" aria-hidden="true" />
                      <span className="text-muted">{t.noDemo}</span>
                    </>
                  )}
                </li>
              </ul>
            </Block>

            {related.length > 0 ? (
              <div className="border-t border-border pt-10">
                {related.map((r) => (
                  <Link
                    key={r.slug}
                    href={`/${lang}/projects/${r.slug}`}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-indigo/40"
                  >
                    <span>
                      <span className="block text-xs text-subtle">{t.related}</span>
                      <span className="mt-1 block font-semibold text-fg">{r.title}</span>
                    </span>
                    <ArrowRight
                      className="size-5 text-indigo-text transition-transform group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          {/* Sidebar */}
          <aside className="order-first lg:order-none">
            <div className="space-y-6 lg:sticky lg:top-24">
              <dl className="grid grid-cols-2 gap-4 rounded-2xl border border-border bg-surface p-5 text-sm lg:grid-cols-1">
                <div>
                  <dt className="text-xs text-subtle">{t.category}</dt>
                  <dd className="mt-1 text-fg">{pick(p.category, lang)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-subtle">{t.status}</dt>
                  <dd className="mt-1 text-fg">{dict.projects.status[p.status]}</dd>
                </div>
              </dl>
              <nav aria-label={t.tableOfContents} className="hidden lg:block">
                <p className="mb-3 font-mono text-xs tracking-[0.14em] text-subtle uppercase">{t.tableOfContents}</p>
                <ol className="space-y-1.5 border-l border-border text-sm">
                  {blocks.map((b, i) => (
                    <li key={b.id}>
                      <a
                        href={`#${b.id}`}
                        className="-ml-px flex gap-2 border-l border-transparent py-0.5 pl-4 text-muted transition-colors hover:border-indigo hover:text-fg"
                      >
                        <span className="font-mono text-xs text-subtle">{String(i + 1).padStart(2, "0")}</span>
                        {b.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </aside>
        </div>
      </Container>
    </article>
  );
}
