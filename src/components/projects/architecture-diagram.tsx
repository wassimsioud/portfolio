import { ArrowDown } from "lucide-react";
import { Fragment } from "react";
import { pick, type Locale } from "@/i18n/config";
import type { ArchitectureStage } from "@/types";

/**
 * Top-to-bottom architecture flow. Each stage is a row: its label on the
 * left (above on mobile) and the concrete components used at that step.
 * Works for any number of stages and any content width.
 */
export function ArchitectureDiagram({ stages, lang }: { stages: ArchitectureStage[]; lang: Locale }) {
  return (
    <div className="rounded-2xl border border-border bg-surface-2/40 p-4 sm:p-6">
      <ol className="flex flex-col" aria-label={stages.map((s) => pick(s.label, lang)).join(" → ")}>
        {stages.map((stage, i) => (
          <Fragment key={i}>
            <li className="grid gap-3 rounded-xl border border-border-strong bg-surface p-4 sm:grid-cols-[150px_1fr] sm:items-center sm:gap-5">
              <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-cyan-text uppercase">
                <span className="text-subtle">{String(i + 1).padStart(2, "0")}</span>
                {pick(stage.label, lang)}
              </p>
              <ul className="grid gap-2 sm:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]">
                {stage.nodes.map((node) => (
                  <li key={node.name} className="rounded-lg border border-border bg-surface-2/60 px-3 py-2">
                    <p className="font-mono text-[12.5px] leading-snug break-words text-fg">{node.name}</p>
                    <p className="mt-0.5 text-xs leading-snug text-muted">{pick(node.detail, lang)}</p>
                  </li>
                ))}
              </ul>
            </li>
            {i < stages.length - 1 ? (
              <li aria-hidden="true" className="flex justify-center py-1.5 text-indigo-text">
                <ArrowDown className="size-4" />
              </li>
            ) : null}
          </Fragment>
        ))}
      </ol>
    </div>
  );
}
