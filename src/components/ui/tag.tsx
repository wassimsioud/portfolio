import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Small, low-emphasis technology label. */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border border-border bg-surface-2/60 px-2 py-0.5 font-mono text-[11.5px] leading-5 text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

type Tone = "indigo" | "cyan" | "neutral" | "amber";

const tones: Record<Tone, string> = {
  indigo: "border-indigo/30 bg-indigo/10 text-indigo-text",
  cyan: "border-cyan/30 bg-cyan/10 text-cyan-text",
  neutral: "border-border-strong bg-surface-2 text-muted",
  amber: "border-amber-500/30 bg-amber-500/10 text-amber-700 dark:text-amber-300",
};

/** Status / category pill. */
export function Pill({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
