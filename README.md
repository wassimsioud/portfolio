# Wassim Sioud — Portfolio

Personal portfolio of Wassim Sioud, AI Engineer and Data Science & AI engineering student.

**Stack:** Next.js 16 (App Router, Cache Components), TypeScript, Tailwind CSS v4, Framer Motion, Lucide icons. Deployed on Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000 → redirects to /en or /fr
```

| Command         | What it does                      |
| --------------- | --------------------------------- |
| `npm run dev`   | Development server                |
| `npm run build` | Production build (also type-checks) |
| `npm run start` | Serve the production build        |
| `npm run lint`  | ESLint                            |

## Editing content

All content is static data. You don't need to touch any components to change it.

| What                         | Where                                     |
| ---------------------------- | ----------------------------------------- |
| Name, email, social links    | `src/data/site.ts`                        |
| Projects and project pages   | `src/data/projects.ts`                    |
| Skills                       | `src/data/skills.ts`                      |
| Education and languages      | `src/data/education.ts`                   |
| Achievements                 | `src/data/achievements.ts`                |
| UI text (EN / FR)            | `src/i18n/dictionaries/en.ts`, `fr.ts`    |
| CV                           | `public/cv/wassim-sioud-cv.pdf`           |

- **Add a project:** append an object to `projects` in `src/data/projects.ts`. Its page `/[lang]/projects/[slug]`, its sitemap entry and its filter category are generated automatically. Every text field takes `{ en, fr }`.
- **Translations:** `fr.ts` is typed against `en.ts`, so a missing French key fails the build. Technology names are never translated.
- **CV:** drop the PDF at `public/cv/wassim-sioud-cv.pdf` and redeploy. Until the file exists, the download buttons show as disabled ("CV available soon"), so visitors never hit a 404.

### Content rules

The site only states what can be verified:

- Project features were checked against the public repositories (`gestion-catalogue`, `sales-data-warehouse`).
- Work that was only studied is listed under **Explored**.
- Planned work is listed under **Future extensions**.
- Projects without a public repository say so explicitly.

## Contact form

`POST /api/contact` sends the message through the [Resend](https://resend.com) HTTP API. Credentials stay server-side only.

| Variable              | Purpose                                                  |
| --------------------- | -------------------------------------------------------- |
| `RESEND_API_KEY`      | Resend API key                                           |
| `CONTACT_TO_EMAIL`    | Inbox that receives messages                             |
| `CONTACT_FROM_EMAIL`  | Verified sender, e.g. `Portfolio <contact@your-domain>`  |

While these are missing, the form shows a "not configured, email me directly" message.

Protection in place:

- The same validation runs on the client and the server (`src/lib/contact.ts`).
- A hidden honeypot field catches bots.
- Submissions faster than 3 seconds are rejected.
- Each IP is limited to 3 messages per 10 minutes. This limit is per server instance.
- The request body is capped in size.
- Message content is HTML-escaped before it goes into the email.

## SEO

- **Metadata:** each locale and page has its own metadata, with hreflang alternates and canonical URLs.
- **Open Graph image:** generated per locale (`src/app/[lang]/opengraph-image.tsx`).
- **JSON-LD:** a `Person` on the home page and a `CreativeWork` on each project page.
- **Crawling:** `sitemap.xml` and `robots.txt` are generated.

Set `NEXT_PUBLIC_SITE_URL` once the custom domain is live. On Vercel, the production URL is used as a fallback until then.

## Deploying on Vercel

1. Push the repository to GitHub and import it in Vercel. The framework is detected automatically.
2. Add the environment variables from `.env.example`.
3. Add the custom domain, then set `NEXT_PUBLIC_SITE_URL` to it and redeploy.

## Structure

```
src/
  app/
    [lang]/                layout, home page, not-found, OG image
      projects/[slug]/     project case-study pages
    api/contact/           contact form endpoint
    global-not-found.tsx   404 for unmatched URLs
    sitemap.ts, robots.ts, icon.svg, globals.css
  components/
    layout/                navbar, footer, theme toggle, language switcher
    sections/              hero, about, skills, projects, education, achievements, contact
    projects/              project card, filterable grid, details page, architecture diagram
    ui/                    button, section, tags, reveal, CV button, brand icons
  data/                    all site content
  i18n/                    locale config and EN/FR dictionaries
  lib/                     validation, SEO helpers, CV check
  types/                   shared types
  proxy.ts                 redirects / to the visitor's language
```
