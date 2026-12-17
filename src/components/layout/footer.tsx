import { ArrowUp, Mail } from "lucide-react";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Container } from "@/components/ui/section";

interface FooterProps {
  lang: Locale;
  dict: Dictionary;
}

export function Footer({ lang, dict }: FooterProps) {
  const quick = (["home", "about", "projects", "contact"] as const).map((id) => ({
    href: `/${lang}#${id}`,
    label: dict.nav[id],
  }));

  const social = [
    { href: site.githubUrl, label: "GitHub", Icon: GithubIcon, external: true },
    { href: site.linkedinUrl, label: "LinkedIn", Icon: LinkedinIcon, external: true },
    { href: `mailto:${site.email}`, label: dict.contact.emailLabel, Icon: Mail, external: false },
  ];

  return (
    <footer className="border-t border-border">
      <Container className="py-12">
        <div className="grid gap-10 sm:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-semibold text-fg">{site.name}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted">{dict.footer.tagline}</p>
          </div>

          <nav aria-label={dict.footer.quickLinks}>
            <p className="mb-3 font-mono text-xs tracking-[0.14em] text-subtle uppercase">
              {dict.footer.quickLinks}
            </p>
            <ul className="space-y-2 text-sm">
              {quick.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-muted transition-colors hover:text-fg">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.14em] text-subtle uppercase">
              {dict.footer.social}
            </p>
            <ul className="space-y-2 text-sm">
              {social.map(({ href, label, Icon, external }) => (
                <li key={href}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="inline-flex items-center gap-2 text-muted transition-colors hover:text-fg"
                  >
                    <Icon className="size-4" aria-hidden="true" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col-reverse items-start justify-between gap-4 border-t border-border pt-6 text-xs text-subtle sm:flex-row sm:items-center">
          <p>{dict.footer.rights}</p>
          <a href="#top" className="inline-flex items-center gap-1.5 transition-colors hover:text-fg">
            <ArrowUp className="size-3.5" aria-hidden="true" />
            {dict.footer.backToTop}
          </a>
        </div>
      </Container>
    </footer>
  );
}
