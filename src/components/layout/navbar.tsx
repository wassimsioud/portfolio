"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navSectionIds, sectionIds, site, type SectionId } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { cn } from "@/lib/utils";
import { CvButton } from "@/components/ui/cv-button";
import { LanguageSwitcher } from "./language-switcher";
import { ThemeToggle } from "./theme-toggle";

interface NavbarProps {
  lang: Locale;
  nav: Dictionary["nav"];
  theme: Dictionary["theme"];
  language: Dictionary["language"];
  cvAvailable: boolean;
}

/** Highlights the section currently in the middle band of the viewport. */
function useActiveSection(enabled: boolean): SectionId | null {
  const [active, setActive] = useState<SectionId | null>(null);

  useEffect(() => {
    if (!enabled) return;
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id as SectionId);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [enabled]);

  return enabled ? active : null;
}

export function Navbar({ lang, nav, theme, language, cvAvailable }: NavbarProps) {
  const pathname = usePathname();
  const onHome = pathname === `/${lang}` || pathname === `/${lang}/`;
  const active = useActiveSection(onHome);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu with Escape and lock page scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const href = (id: SectionId) => (onHome ? `#${id}` : `/${lang}#${id}`);
  const links = navSectionIds.map((id) => ({ id, label: nav[id] }));

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-300",
        scrolled || open ? "glass border-b border-border" : "border-b border-transparent",
      )}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-surface focus:px-3 focus:py-2 focus:text-sm"
      >
        {nav.skipToContent}
      </a>

      <nav
        aria-label={nav.mainNavigation}
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link
          href={`/${lang}`}
          className="group flex items-center gap-2.5 font-semibold tracking-tight text-fg"
          onClick={() => setOpen(false)}
        >
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-lg border border-border-strong bg-surface font-mono text-[13px] text-indigo-text transition-colors group-hover:border-indigo/50"
          >
            {site.initials}
          </span>
          <span className="text-[15px]">{site.name}</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          <ul className="mr-2 flex items-center gap-0.5">
            {links.map(({ id, label }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={href(id)}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "relative rounded-md px-3 py-2 text-sm transition-colors",
                      isActive ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {label}
                    {isActive ? (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-indigo to-cyan"
                        transition={{ type: "spring", stiffness: 400, damping: 34 }}
                      />
                    ) : null}
                  </a>
                </li>
              );
            })}
          </ul>
          <LanguageSwitcher lang={lang} label={language.label} switchLabel={language.switchTo} />
          <ThemeToggle label={theme.toggle} />
          <CvButton
            available={cvAvailable}
            label={nav.downloadCv}
            unavailableLabel={nav.cvUnavailable}
            variant="primary"
            size="sm"
            className="ml-2"
          />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-1 lg:hidden">
          <ThemeToggle label={theme.toggle} />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? nav.closeMenu : nav.openMenu}
            className="inline-flex size-9 items-center justify-center rounded-lg text-fg hover:bg-surface-2"
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="overflow-hidden border-t border-border bg-bg lg:hidden"
          >
            <div className="mx-auto max-w-6xl px-5 pt-3 pb-6 sm:px-8">
              <ul className="flex flex-col">
                {links.map(({ id, label }) => (
                  <li key={id}>
                    <a
                      href={href(id)}
                      onClick={() => setOpen(false)}
                      aria-current={active === id ? "location" : undefined}
                      className={cn(
                        "flex items-center justify-between border-b border-border py-3.5 text-base",
                        active === id ? "text-fg" : "text-muted",
                      )}
                    >
                      {label}
                      {active === id ? (
                        <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between gap-3">
                <LanguageSwitcher lang={lang} label={language.label} switchLabel={language.switchTo} />
                <CvButton
                  available={cvAvailable}
                  label={nav.downloadCv}
                  unavailableLabel={nav.cvUnavailable}
                  variant="primary"
                  size="md"
                />
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
