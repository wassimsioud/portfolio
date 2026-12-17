"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import type { ProjectFilter } from "@/types";
import { cn } from "@/lib/utils";
import { ProjectCard, type ProjectCardData, type ProjectCardLabels } from "./project-card";

type FilterKey = "all" | ProjectFilter;

interface ProjectGridProps {
  projects: ProjectCardData[];
  filters: { key: FilterKey; label: string }[];
  filtersLabel: string;
  emptyLabel: string;
  labels: ProjectCardLabels;
  lang: string;
}

export function ProjectGrid({ projects, filters, filtersLabel, emptyLabel, labels, lang }: ProjectGridProps) {
  const [active, setActive] = useState<FilterKey>("all");
  const reduce = useReducedMotion();

  const visible = active === "all" ? projects : projects.filter((p) => p.filters.includes(active));
  const count = (key: FilterKey) =>
    key === "all" ? projects.length : projects.filter((p) => p.filters.includes(key)).length;

  return (
    <div>
      <div
        role="toolbar"
        aria-label={filtersLabel}
        className="-mx-5 mb-8 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {filters.map(({ key, label }) => {
          const selected = active === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              aria-pressed={selected}
              className={cn(
                "inline-flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm transition-colors",
                selected
                  ? "border-indigo/50 bg-indigo/10 text-fg"
                  : "border-border text-muted hover:border-border-strong hover:text-fg",
              )}
            >
              {label}
              <span
                className={cn(
                  "font-mono text-[11px]",
                  selected ? "text-indigo-text" : "text-subtle",
                )}
              >
                {count(key)}
              </span>
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length === 0 ? emptyLabel : `${visible.length} / ${projects.length}`}
      </p>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-border p-10 text-center text-muted">{emptyLabel}</p>
      ) : (
        <motion.ul layout={!reduce} className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className="h-full"
              >
                <ProjectCard project={project} labels={labels} lang={lang} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      )}
    </div>
  );
}
