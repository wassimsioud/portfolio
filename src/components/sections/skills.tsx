import { BrainCircuit, Code2, Database, Globe, Sparkles, Wrench, type LucideIcon } from "lucide-react";
import { skillCategories } from "@/data/skills";
import { pick, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import type { SkillIcon } from "@/types";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

const ICONS: Record<SkillIcon, LucideIcon> = {
  code: Code2,
  brain: BrainCircuit,
  sparkles: Sparkles,
  database: Database,
  globe: Globe,
  wrench: Wrench,
};

export function Skills({ dict, lang }: { dict: Dictionary; lang: Locale }) {
  const t = dict.skills;

  return (
    <Section id="skills" eyebrow={t.eyebrow} title={t.title} description={t.description}>
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((cat, i) => {
          const Icon = ICONS[cat.icon];
          return (
            <Reveal as="li" key={cat.id} delay={(i % 3) * 0.06}>
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-border-strong">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg border border-indigo/25 bg-indigo/10 text-indigo-text">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <h3 className="text-[15px] leading-snug font-semibold text-fg">{pick(cat.title, lang)}</h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-muted">{pick(cat.capability, lang)}</p>
                <ul className="mt-5 flex flex-wrap gap-1.5 border-t border-border pt-4">
                  {cat.items.map((item) => (
                    <li
                      key={item.name}
                      className="rounded-md bg-surface-2 px-2 py-1 text-[13px] text-fg/90"
                    >
                      {item.name}
                      {item.note ? (
                        <span className="ml-1 text-xs text-subtle">({pick(item.note, lang)})</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </ul>
    </Section>
  );
}
