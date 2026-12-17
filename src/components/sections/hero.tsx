import { ArrowRight, CalendarCheck, Globe2, MapPin, MessageSquare } from "lucide-react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ButtonLink } from "@/components/ui/button";
import { CvButton } from "@/components/ui/cv-button";
import { Container } from "@/components/ui/section";
import { HeroVisual } from "./hero-visual";

interface HeroProps {
  dict: Dictionary;
  cvAvailable: boolean;
}

const FACT_ICONS = [MapPin, Globe2, CalendarCheck];

export function Hero({ dict, cvAvailable }: HeroProps) {
  const t = dict.hero;

  return (
    <section
      id="home"
      aria-labelledby="home-heading"
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Background: faint grid fading out, one soft accent glow. */}
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="absolute -top-40 left-1/2 -z-10 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_srgb,var(--indigo)_16%,transparent),transparent)]"
      />

      <Container className="grid items-center gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div>
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-border-strong bg-surface/60 px-3 py-1 font-mono text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>
            {t.eyebrow}
          </p>

          <h1 id="home-heading" className="mt-6 tracking-tight">
            <span className="animate-rise block text-lg font-medium text-muted [animation-delay:60ms] sm:text-xl">
              {t.greeting}
            </span>
            <span className="animate-rise mt-3 block text-[2.15rem] leading-[1.12] font-semibold text-balance text-fg [animation-delay:120ms] sm:text-5xl lg:text-[3.35rem]">
              <span className="text-gradient">{t.headline.lead}</span> {t.headline.rest}
            </span>
          </h1>

          <p className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-pretty text-muted [animation-delay:180ms] sm:text-lg">
            {t.description}
          </p>

          <ul className="animate-rise mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted [animation-delay:220ms]">
            {t.facts.map((fact, i) => {
              const Icon = FACT_ICONS[i] ?? MapPin;
              return (
                <li key={fact} className="inline-flex items-center gap-1.5">
                  <Icon className="size-4 text-cyan-text" aria-hidden="true" />
                  {fact}
                </li>
              );
            })}
          </ul>

          <div className="animate-rise mt-9 flex flex-wrap items-center gap-3 [animation-delay:260ms]">
            <ButtonLink href="#projects" native size="lg">
              {t.primaryCta}
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>
            <CvButton
              available={cvAvailable}
              label={t.secondaryCta}
              unavailableLabel={dict.nav.cvUnavailable}
              size="lg"
            />
            <ButtonLink href="#contact" native variant="ghost" size="lg">
              <MessageSquare className="size-4" aria-hidden="true" />
              {t.tertiaryCta}
            </ButtonLink>
          </div>
        </div>

        <div className="animate-rise [animation-delay:200ms]">
          <HeroVisual caption={t.visualCaption} stages={t.visualStages} />
        </div>
      </Container>
    </section>
  );
}
