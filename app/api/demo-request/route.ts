import { EmailClient } from "@azure/communication-email";
import { buildDemoRequestEmail, DEMO_REQUEST_RECIPIENTS } from "@/lib/demo-request-email";

/**
 * Receives "Request a Demo" submissions and delivers them.
 *
 * Delivery, in order of preference (configure in .env.local locally, and in
 * Azure Static Web App → Settings → Environment variables for the live site):
 *  1. Email via Azure Communication Services:
 *       AZURE_COMMUNICATION_CONNECTION_STRING, AZURE_COMMUNICATION_EMAIL_FROM
 *       Recipients: DEMO_REQUEST_EMAIL_TO if set, else DEMO_REQUEST_RECIPIENTS in lib/demo-request-email.ts
 *  2. DEMO_REQUEST_WEBHOOK_URL - any endpoint that accepts a JSON POST (Zapier, Make, Slack, a CRM).
 * With neither, development logs the request to the terminal so the form can be demoed, and
 * production returns 503 so visitors are never told a request was sent when it was not.
 */

const LIMITS = { name: 120, email: 200, company: 160, phone: 40, message: 4000 } as const;
type Field = keyof typeof LIMITS;
type Submission = Record<Field, string> & { source: string; submittedAt: string };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function sendEmail(s: Submission, connection: string, from: string, to: readonly string[]) {
  const client = new EmailClient(connection);
  const poller = await client.beginSend(buildDemoRequestEmail({ request: s, senderAddress: from, recipients: to }));
  const result = await poller.pollUntilDone();
  if (result.status !== "Succeeded") throw new Error(`email status ${result.status}${result.error ? `: ${result.error.message}` : ""}`);
}

async function sendWebhook(s: Submission, url: string) {
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(s) });
  if (!res.ok) throw new Error(`webhook responded ${res.status}`);
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  // Spam trap: bots fill the hidden "website" field. Pretend success, deliver nothing.
  if (typeof body.website === "string" && body.website.trim()) return Response.json({ ok: true });

  const data = {} as Record<Field, string>;
  for (const key of Object.keys(LIMITS) as Field[]) {
    const v = typeof body[key] === "string" ? (body[key] as string).trim() : "";
    data[key] = v.slice(0, LIMITS[key]);
  }

  const invalid: Field[] = [];
  if (data.name.length < 2) invalid.push("name");
  if (!EMAIL.test(data.email)) invalid.push("email");
  if (!data.company) invalid.push("company");
  if (invalid.length) return Response.json({ ok: false, error: "invalid_fields", fields: invalid }, { status: 422 });

  const submission: Submission = { ...data, source: "eqip-website", submittedAt: new Date().toISOString() };

  const connection = process.env.AZURE_COMMUNICATION_CONNECTION_STRING;
  const from = process.env.AZURE_COMMUNICATION_EMAIL_FROM;
  const configuredTo = (process.env.DEMO_REQUEST_EMAIL_TO ?? "")
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);
  const to = configuredTo.length ? configuredTo : DEMO_REQUEST_RECIPIENTS;
  const webhook = process.env.DEMO_REQUEST_WEBHOOK_URL;

  try {
    if (connection && from && to.length) {
      await sendEmail(submission, connection, from, to);
      return Response.json({ ok: true });
    }
    if (webhook) {
      await sendWebhook(submission, webhook);
      return Response.json({ ok: true });
    }
  } catch (err) {
    console.error("[demo-request] delivery failed:", err);
    return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[demo-request] No delivery configured (set AZURE_COMMUNICATION_CONNECTION_STRING and AZURE_COMMUNICATION_EMAIL_FROM); logging instead:", submission);
    return Response.json({ ok: true, delivered: "log" });
  }
  console.error("[demo-request] No delivery configured; request not delivered.");
  return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
}
