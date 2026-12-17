import { notFound } from "next/navigation";
import { About } from "@/components/sections/about";
import { Achievements } from "@/components/sections/achievements";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { hasCv } from "@/lib/cv";
import { jsonLdString, personJsonLd } from "@/lib/seo";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(personJsonLd(lang, dict.meta.description)) }}
      />
      <Hero dict={dict} cvAvailable={hasCv()} />
      <About dict={dict} />
      <Skills dict={dict} lang={lang} />
      <Projects dict={dict} lang={lang} />
      <Education dict={dict} lang={lang} />
      <Achievements dict={dict} lang={lang} />
      <Contact dict={dict} />
    </>
  );
}
