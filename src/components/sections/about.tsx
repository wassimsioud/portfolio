import { BrainCircuit, GraduationCap, MapPin, Plane, Target } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";

export function About({ dict }: { dict: Dictionary }) {
  const t = dict.about;
  const cards = [
    { Icon: BrainCircuit, ...t.cards.field },
    { Icon: GraduationCap, ...t.cards.education },
    { Icon: MapPin, ...t.cards.location },
    { Icon: Target, ...t.cards.objective },
  ];

  return (
    <Section id="about" eyebrow={t.eyebrow} title={t.title}>
      <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr] lg:gap-16">
        <Reveal>
          <p className="mb-6 border-l-2 border-indigo pl-4 text-lg font-medium text-pretty text-fg sm:text-xl">
            {t.tagline}
          </p>
          <div className="space-y-4 text-base leading-relaxed text-pretty text-muted">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <dl className="grid gap-3 sm:grid-cols-2">
            {cards.map(({ Icon, label, value }) => (
              <div
                key={label}
                className="rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
              >
                <dt className="flex items-center gap-2 text-xs font-medium tracking-wide text-subtle uppercase">
                  <Icon className="size-4 text-indigo-text" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-2 text-[15px] font-medium text-fg">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-3 flex items-center gap-2.5 rounded-xl border border-cyan/25 bg-cyan/5 p-4 text-sm text-fg">
            <Plane className="size-4 shrink-0 text-cyan-text" aria-hidden="true" />
            {t.mobility}
          </p>
        </Reveal>
      </div>
    </Section>
  );
}
