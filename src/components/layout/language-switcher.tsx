"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { LOCALE_COOKIE, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  lang: Locale;
  label: string;
  switchLabel: string;
  className?: string;
}

/** Replace the locale segment of a path: /en/projects/x -> /fr/projects/x */
function swapLocale(pathname: string, target: Locale) {
  const segments = pathname.split("/");
  if ((locales as readonly string[]).includes(segments[1] ?? "")) {
    segments[1] = target;
    return segments.join("/") || `/${target}`;
  }
  return `/${target}${pathname === "/" ? "" : pathname}`;
}

/** Remember an explicit language choice for the root redirect (1 year). */
function rememberLocale(target: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=31536000; samesite=lax`;
}

export function LanguageSwitcher({ lang, label, switchLabel, className }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? `/${lang}`;
  const router = useRouter();

  function onSelect(event: MouseEvent<HTMLAnchorElement>, target: Locale) {
    rememberLocale(target);
    if (target === lang) {
      event.preventDefault();
      return;
    }
    // Keep the current section (#projects…) when switching language.
    if (window.location.hash) {
      event.preventDefault();
      router.push(swapLocale(pathname, target) + window.location.hash, { scroll: false });
    }
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "inline-flex h-9 items-center rounded-lg border border-border bg-surface-2/50 p-0.5 font-mono text-xs",
        className,
      )}
    >
      {locales.map((code) => {
        const active = code === lang;
        return (
          <Link
            key={code}
            href={swapLocale(pathname, code)}
            hrefLang={code}
            lang={code}
            scroll={false}
            onClick={(e) => onSelect(e, code)}
            aria-current={active ? "true" : undefined}
            aria-label={active ? code.toUpperCase() : switchLabel}
            className={cn(
              "inline-flex h-full items-center rounded-md px-2 font-medium uppercase transition-colors",
              active ? "bg-surface text-fg shadow-sm" : "text-subtle hover:text-fg",
            )}
          >
            {code}
          </Link>
        );
      })}
    </div>
  );
}
