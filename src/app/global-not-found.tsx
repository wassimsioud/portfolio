import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { themeInitScript } from "@/components/layout/theme-toggle";
import { defaultLocale } from "@/i18n/config";
import en from "@/i18n/dictionaries/en";
import "./globals.css";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `404 — ${en.notFound.title}`,
  description: en.notFound.description,
  robots: { index: false },
};

/** 404 for URLs that match no route at all (the root layout lives under [lang]). */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={`dark ${geist.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="grid min-h-dvh place-items-center px-6">
        <main className="max-w-md">
          <p className="font-mono text-sm text-cyan-text">404</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg">{en.notFound.title}</h1>
          <p className="mt-3 text-muted">{en.notFound.description}</p>
          <a
            href={`/${defaultLocale}`}
            className="mt-8 inline-flex h-10 items-center rounded-lg bg-indigo px-4 text-sm font-medium text-white"
          >
            {en.notFound.back}
          </a>
        </main>
      </body>
    </html>
  );
}
