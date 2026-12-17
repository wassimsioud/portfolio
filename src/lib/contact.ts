/**
 * Contact form validation, shared by the client form and the API route so
 * both apply exactly the same rules.
 */

export interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ContactField = keyof ContactInput;

export type ContactErrorCode =
  | "nameRequired"
  | "emailInvalid"
  | "subjectRequired"
  | "messageRequired";

export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>;

/** Server-level failures returned by /api/contact. */
export type ContactFailure = "rateLimited" | "notConfigured" | "generic";

export interface ContactResponse {
  ok: boolean;
  error?: ContactFailure | "invalid";
  fields?: ContactErrors;
}

export const LIMITS = {
  name: [2, 100],
  subject: [3, 150],
  message: [10, 5000],
  email: [3, 254],
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function within(value: string, [min, max]: readonly [number, number]) {
  return value.length >= min && value.length <= max;
}

export function normalizeContact(raw: Partial<Record<ContactField, unknown>>): ContactInput {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  return {
    name: str(raw.name),
    email: str(raw.email),
    subject: str(raw.subject),
    message: str(raw.message),
  };
}

export function validateContact(input: ContactInput): ContactErrors {
  const errors: ContactErrors = {};
  if (!within(input.name, LIMITS.name)) errors.name = "nameRequired";
  if (!within(input.email, LIMITS.email) || !EMAIL_RE.test(input.email))
    errors.email = "emailInvalid";
  if (!within(input.subject, LIMITS.subject)) errors.subject = "subjectRequired";
  if (!within(input.message, LIMITS.message)) errors.message = "messageRequired";
  return errors;
}
