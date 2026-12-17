import { Languages } from "lucide-react";
import { education, spokenLanguages } from "@/data/education";
import { pick, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function Education({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const t = dict.education;

  return (
    <Section id="education" eyebrow={t.eyebrow} title={t.title}>
      <div className="grid gap-12 lg:grid-cols-[1.6fr_1fr] lg:gap-16">
        <ol className="relative border-l border-border pl-8">
          {education.map((entry, i) => (
            <Reveal as="li" key={entry.id} delay={i * 0.06} className="relative pb-10 last:pb-0">
              <span
                aria-hidden="true"
                className={
                  i === 0
                    ? "absolute top-1.5 -left-[37px] size-[10px] rounded-full bg-gradient-to-br from-indigo to-cyan ring-4 ring-bg"
                    : "absolute top-1.5 -left-[37px] size-[10px] rounded-full border-2 border-border-strong bg-bg"
                }
              />
              {entry.period ? (
                <p className="mb-1.5 font-mono text-xs text-cyan-text">{entry.period}</p>
              ) : null}
              <h3 className="text-lg font-semibold text-fg">{pick(entry.title, lang)}</h3>
              {entry.field ? <p className="mt-1 text-[15px] text-muted">{pick(entry.field, lang)}</p> : null}
              {entry.institution ? (
                <p className="mt-1 text-sm text-subtle">{entry.institution}</p>
              ) : null}
              {entry.status ? (
                <p className="mt-3 inline-flex rounded-full border border-indigo/30 bg-indigo/10 px-2.5 py-0.5 text-xs font-medium text-indigo-text">
                  {pick(entry.status, lang)}
                </p>
              ) : null}
            </Reveal>
          ))}
        </ol>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="flex items-center gap-2 text-[15px] font-semibold text-fg">
              <Languages className="size-[18px] text-indigo-text" aria-hidden="true" />
              {t.languagesTitle}
            </h3>
            <ul className="mt-5 space-y-4">
              {spokenLanguages.map((l) => (
                <li key={l.certificate} className="flex items-center justify-between gap-4">
                  <span className="text-[15px] text-fg">{pick(l.name, lang)}</span>
                  <span className="rounded-md border border-border-strong bg-surface-2 px-2 py-0.5 font-mono text-xs text-muted">
                    {l.certificate}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
