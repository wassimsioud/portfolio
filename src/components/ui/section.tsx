import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-6xl px-5 sm:px-8", className)}>{children}</div>;
}

interface SectionProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

/** Standard page section with an accessible heading linked via aria-labelledby. */
export function Section({ id, eyebrow, title, description, children, className }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={cn("py-20 sm:py-28", className)}>
      <Container>
        <Reveal>
          <header className="mb-12 max-w-2xl sm:mb-14">
            <p className="mb-3 font-mono text-xs font-medium tracking-[0.18em] text-cyan-text uppercase">
              {eyebrow}
            </p>
            <h2
              id={headingId}
              className="text-3xl font-semibold tracking-tight text-balance text-fg sm:text-4xl"
            >
              {title}
            </h2>
            {description ? (
              <p className="mt-4 text-base leading-relaxed text-pretty text-muted">{description}</p>
            ) : null}
          </header>
        </Reveal>
        {children}
      </Container>
    </section>
  );
}
