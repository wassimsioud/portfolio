import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/section";
import { defaultLocale } from "@/i18n/config";
import en from "@/i18n/dictionaries/en";

/**
 * Rendered when notFound() is called inside a locale (e.g. unknown project
 * slug). not-found files receive no params, so this uses the default locale.
 */
export default function NotFound() {
  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center pt-24">
      <p className="font-mono text-sm text-cyan-text">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{en.notFound.title}</h1>
      <p className="mt-3 max-w-md text-muted">{en.notFound.description}</p>
      <ButtonLink href={`/${defaultLocale}`} className="mt-8">
        <ArrowLeft className="size-4" aria-hidden="true" />
        {en.notFound.back}
      </ButtonLink>
    </Container>
  );
}
