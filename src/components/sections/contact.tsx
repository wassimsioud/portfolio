import { ArrowUpRight, Mail } from "lucide-react";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { GithubIcon, LinkedinIcon } from "@/components/ui/brand-icons";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/ui/section";
import { ContactForm } from "./contact-form";

export function Contact({ dict }: { dict: Dictionary }) {
  const t = dict.contact;
  const channels = [
    { label: t.emailLabel, value: site.email, href: `mailto:${site.email}`, Icon: Mail, external: false },
    { label: "LinkedIn", value: "linkedin.com/in/wassimsioud", href: site.linkedinUrl, Icon: LinkedinIcon, external: true },
    { label: "GitHub", value: "github.com/wassimsioud", href: site.githubUrl, Icon: GithubIcon, external: true },
  ];

  return (
    <Section id="contact" eyebrow={t.eyebrow} title={t.title} description={t.description}>
      <div className="grid gap-8 lg:grid-cols-[1fr_1.45fr] lg:gap-12">
        <Reveal>
          <ul className="space-y-3">
            {channels.map(({ label, value, href, Icon, external }) => (
              <li key={href}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-indigo/40"
                >
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border-strong bg-surface-2 text-fg">
                    <Icon className="size-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-xs text-subtle">{label}</span>
                    <span className="block truncate text-[15px] font-medium text-fg">{value}</span>
                  </span>
                  <ArrowUpRight
                    className="size-4 shrink-0 text-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.08}>
          <ContactForm t={t.form} />
        </Reveal>
      </div>
    </Section>
  );
}
