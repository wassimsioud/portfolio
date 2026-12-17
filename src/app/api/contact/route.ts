import { normalizeContact, validateContact, type ContactResponse } from "@/lib/contact";

/**
 * POST /api/contact — sends the contact form by email through Resend's HTTP API.
 *
 * Credentials stay on the server (never prefixed with NEXT_PUBLIC_):
 *   RESEND_API_KEY      API key from https://resend.com
 *   CONTACT_TO_EMAIL    inbox that receives messages
 *   CONTACT_FROM_EMAIL  verified sender, e.g. "Portfolio <contact@your-domain>"
 *
 * Spam protection: honeypot field, minimum fill time, per-IP rate limit,
 * strict validation and a body size cap.
 */

const MIN_FILL_MS = 3_000;
const MAX_BODY_BYTES = 10_000;
const RATE_LIMIT = { max: 3, windowMs: 10 * 60 * 1000 };

/**
 * Best-effort in-memory limiter. On serverless platforms each instance has its
 * own memory, so this slows bursts rather than enforcing a global quota.
 */
const hits = new Map<string, number[]>();

function rateLimited(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT.windowMs);
  if (recent.length >= RATE_LIMIT.max) {
    hits.set(ip, recent);
    return true;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5_000) hits.clear(); // bound memory
  return false;
}

function json(body: ContactResponse, status = 200) {
  return Response.json(body, { status });
}

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] ?? c,
  );
}

export async function POST(request: Request) {
  const now = Date.now();

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, error: "invalid" }, 415);
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json({ ok: false, error: "invalid" }, 413);

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw) as Record<string, unknown>;
  } catch {
    return json({ ok: false, error: "invalid" }, 400);
  }

  // Bots: pretend success so they do not adapt, but send nothing.
  const startedAt = typeof body.startedAt === "number" ? body.startedAt : 0;
  if ((typeof body.website === "string" && body.website.length > 0) || !startedAt || now - startedAt < MIN_FILL_MS) {
    return json({ ok: true });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip, now)) return json({ ok: false, error: "rateLimited" }, 429);

  const input = normalizeContact(body);
  const fields = validateContact(input);
  if (Object.keys(fields).length > 0) return json({ ok: false, error: "invalid", fields }, 422);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Email service not configured: set RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL.");
    return json({ ok: false, error: "notConfigured" }, 503);
  }

  // Strip line breaks from the header-bound subject.
  const subject = `[Portfolio] ${input.subject.replace(/[\r\n]+/g, " ")}`;
  const html = `
    <p><strong>From:</strong> ${escapeHtml(input.name)} &lt;${escapeHtml(input.email)}&gt;</p>
    <p><strong>Subject:</strong> ${escapeHtml(input.subject)}</p>
    <hr />
    <p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: input.email,
        subject,
        text: `From: ${input.name} <${input.email}>\nSubject: ${input.subject}\n\n${input.message}`,
        html,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("[contact] Resend error", res.status, await res.text().catch(() => ""));
      return json({ ok: false, error: "generic" }, 502);
    }
    return json({ ok: true });
  } catch (error) {
    console.error("[contact] Send failed", error);
    return json({ ok: false, error: "generic" }, 502);
  }
}
