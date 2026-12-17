import { ImageResponse } from "next/og";
import { site } from "@/data/site";
import { hasLocale, type Locale } from "@/i18n/config";
import en from "@/i18n/dictionaries/en";
import fr from "@/i18n/dictionaries/fr";

export const alt = `${site.name} — ${site.jobTitle}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const DICTS = { en, fr } as const;

/** Social preview card, generated at build time for each locale. */
export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang: Locale = hasLocale(raw) ? raw : "en";
  const t = DICTS[lang];
  const tags = ["Generative AI", "RAG · MCP", "Machine Learning", "Data Engineering"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0B1020",
          backgroundImage:
            "radial-gradient(circle at 85% 10%, rgba(99,102,241,0.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(34,211,238,0.18), transparent 40%)",
          color: "#F8FAFC",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 14,
              border: "2px solid rgba(99,102,241,0.6)",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              color: "#A5B4FC",
            }}
          >
            {site.initials}
          </div>
          <div style={{ display: "flex", fontSize: 22, color: "#94A3B8", letterSpacing: 3, textTransform: "uppercase" }}>
            {t.hero.eyebrow}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ display: "flex", fontSize: 40, marginTop: 12, color: "#CBD5E1", maxWidth: 980 }}>
            {`${t.hero.headline.lead} ${t.hero.headline.rest}`}
          </div>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {tags.map((tag) => (
            <div
              key={tag}
              style={{
                display: "flex",
                padding: "10px 18px",
                borderRadius: 999,
                border: "1px solid rgba(148,163,184,0.3)",
                background: "rgba(21,29,50,0.8)",
                fontSize: 22,
                color: "#E2E8F0",
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
