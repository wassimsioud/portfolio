import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { achievements } from "@/data/achievements";
import { getProject } from "@/data/projects";
import { pick, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function Achievements({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const t = dict.achievements;

  return (
    <Section id="achievements" eyebrow={t.eyebrow} title={t.title}>
      <div className="grid gap-4">
        {achievements.map((a) => {
          const project = a.projectSlug ? getProject(a.projectSlug) : undefined;
          return (
            <Reveal key={a.id}>
              <article className="relative overflow-hidden rounded-2xl border border-border bg-surface p-7 sm:p-10">
                <div
                  aria-hidden="true"
                  className="absolute -top-24 -right-24 size-72 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--cyan)_14%,transparent),transparent)]"
                />
                <div className="relative grid items-center gap-8 md:grid-cols-[auto_1fr] md:gap-14">
                  <div>
                    <p className="text-gradient text-7xl leading-none font-semibold tracking-tight sm:text-8xl">
                      {a.metric}
                    </p>
                    <p className="mt-3 text-sm font-medium text-fg">{pick(a.label, lang)}</p>
                  </div>
                  <div className="md:border-l md:border-border md:pl-14">
                    <h3 className="text-lg font-semibold text-pretty text-fg">{pick(a.description, lang)}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-pretty text-muted">{pick(a.context, lang)}</p>
                    {project ? (
                      <Link
                        href={`/${lang}/projects/${project.slug}`}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-indigo-text hover:underline"
                      >
                        {project.title}
                        <ArrowUpRight className="size-4" aria-hidden="true" />
                      </Link>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
        <p className="text-sm text-subtle">{t.moreSoon}</p>
      </div>
    </Section>
  );
}
