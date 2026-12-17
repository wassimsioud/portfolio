"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import type { Dictionary } from "@/i18n/dictionaries/en";
import {
  LIMITS,
  normalizeContact,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactInput,
  type ContactResponse,
} from "@/lib/contact";
import { cn } from "@/lib/utils";
import { buttonClasses } from "@/components/ui/button";

type Status = "idle" | "sending" | "success" | "error";

const EMPTY: ContactInput = { name: "", email: "", subject: "", message: "" };

export function ContactForm({ t }: { t: Dictionary["contact"]["form"] }) {
  const [values, setValues] = useState<ContactInput>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);
  const startedAt = useRef<number>(0);
  const fieldRefs = useRef<Partial<Record<ContactField, HTMLInputElement | HTMLTextAreaElement | null>>>({});

  // Time the form was shown: submissions faster than a human can type are rejected server-side.
  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function update(field: ContactField, value: string) {
    const next = { ...values, [field]: value };
    setValues(next);
    if (submitted) setErrors(validateContact(normalizeContact(next)));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const input = normalizeContact(values);
    const found = validateContact(input);
    setErrors(found);
    const firstInvalid = (Object.keys(found) as ContactField[])[0];
    if (firstInvalid) {
      fieldRefs.current[firstInvalid]?.focus();
      return;
    }

    const honeypot = (new FormData(event.currentTarget).get("website") as string) ?? "";
    setStatus("sending");
    setServerError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website: honeypot, startedAt: startedAt.current }),
      });
      const data = (await res.json().catch(() => ({ ok: false }))) as ContactResponse;
      if (res.ok && data.ok) {
        setStatus("success");
        setValues(EMPTY);
        setSubmitted(false);
        setErrors({});
        return;
      }
      if (data.fields) setErrors(data.fields);
      const key = data.error && data.error !== "invalid" ? data.error : "generic";
      setServerError(t.errors[key]);
      setStatus("error");
    } catch {
      setServerError(t.errors.generic);
      setStatus("error");
    }
  }

  const fields: {
    name: ContactField;
    label: string;
    placeholder: string;
    type?: string;
    autoComplete?: string;
    multiline?: boolean;
    max: number;
  }[] = [
    { name: "name", label: t.name, placeholder: t.namePlaceholder, autoComplete: "name", max: LIMITS.name[1] },
    { name: "email", label: t.email, placeholder: t.emailPlaceholder, type: "email", autoComplete: "email", max: LIMITS.email[1] },
    { name: "subject", label: t.subject, placeholder: t.subjectPlaceholder, max: LIMITS.subject[1] },
    { name: "message", label: t.message, placeholder: t.messagePlaceholder, multiline: true, max: LIMITS.message[1] },
  ];

  const inputClass =
    "w-full rounded-lg border bg-bg/60 px-3.5 py-2.5 text-[15px] text-fg placeholder:text-subtle/80 transition-colors outline-none focus:border-indigo focus:ring-2 focus:ring-indigo/25";

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex h-full min-h-[320px] flex-col items-center justify-center gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-8 text-center"
      >
        <CheckCircle2 className="size-10 text-emerald-500" aria-hidden="true" />
        <p className="max-w-sm text-fg">{t.success}</p>
        <button type="button" onClick={() => setStatus("idle")} className={buttonClasses("secondary", "sm")}>
          OK
        </button>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={onSubmit} className="relative rounded-2xl border border-border bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((f) => {
          const error = errors[f.name];
          const id = `contact-${f.name}`;
          const errorId = `${id}-error`;
          const common = {
            id,
            name: f.name,
            value: values[f.name],
            placeholder: f.placeholder,
            maxLength: f.max,
            required: true,
            "aria-invalid": error ? true : undefined,
            "aria-describedby": error ? errorId : undefined,
            className: cn(inputClass, error ? "border-red-500/70" : "border-border-strong"),
          };
          return (
            <div key={f.name} className={cn(f.multiline || f.name === "subject" ? "sm:col-span-2" : "")}>
              <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-fg">
                {f.label}
              </label>
              {f.multiline ? (
                <textarea
                  {...common}
                  ref={(el) => {
                    fieldRefs.current[f.name] = el;
                  }}
                  rows={6}
                  onChange={(e) => update(f.name, e.target.value)}
                  className={cn(common.className, "resize-y")}
                />
              ) : (
                <input
                  {...common}
                  ref={(el) => {
                    fieldRefs.current[f.name] = el;
                  }}
                  type={f.type ?? "text"}
                  autoComplete={f.autoComplete}
                  onChange={(e) => update(f.name, e.target.value)}
                />
              )}
              {error ? (
                <p id={errorId} className="mt-1.5 text-xs text-red-500 dark:text-red-400">
                  {t.errors[error]}
                </p>
              ) : null}
            </div>
          );
        })}

        {/* Honeypot: hidden from people and assistive tech; bots tend to fill it. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="contact-website">Website</label>
          <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      {status === "error" && serverError ? (
        <p
          role="alert"
          className="mt-5 flex items-start gap-2 rounded-lg border border-red-500/30 bg-red-500/5 p-3 text-sm text-red-600 dark:text-red-300"
        >
          <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          {serverError}
        </p>
      ) : null}

      <div className="mt-6 flex flex-col-reverse items-start justify-between gap-4 sm:flex-row sm:items-center">
        <p className="text-xs text-subtle">{t.privacy}</p>
        <button
          type="submit"
          disabled={status === "sending"}
          className={buttonClasses("primary", "md", "w-full sm:w-auto")}
        >
          {status === "sending" ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              {t.sending}
            </>
          ) : (
            <>
              <Send className="size-4" aria-hidden="true" />
              {t.submit}
            </>
          )}
        </button>
      </div>
    </form>
  );
}
