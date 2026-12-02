import { EmailClient } from "@azure/communication-email";

/**
 * Receives "Request a Demo" submissions and delivers them.
 *
 * Delivery, in order of preference (configure in .env.local locally, and in
 * Vercel → Project → Settings → Environment Variables for the live site):
 *  1. Email via Azure Communication Services:
 *       AZURE_COMMUNICATION_CONNECTION_STRING, AZURE_COMMUNICATION_EMAIL_FROM, DEMO_REQUEST_EMAIL_TO
 *  2. DEMO_REQUEST_WEBHOOK_URL - any endpoint that accepts a JSON POST (Zapier, Make, Slack, a CRM).
 * With neither, development logs the request to the terminal so the form can be demoed, and
 * production returns 503 so visitors are never told a request was sent when it was not.
 */

const LIMITS = { name: 120, email: 200, company: 160, phone: 40, message: 4000 } as const;
type Field = keyof typeof LIMITS;
type Submission = Record<Field, string> & { source: string; submittedAt: string };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function sendEmail(s: Submission, connection: string, from: string, to: string[]) {
  const rows: Array<[string, string]> = [
    ["Name", s.name],
    ["Work email", s.email],
    ["Company", s.company],
    ["Phone", s.phone || "-"],
    ["Message", s.message || "-"],
    ["Submitted", s.submittedAt],
  ];
  const plainText = `New demo request from the EQIP website\n\n${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\nReply to this email to respond to ${s.name}.`;
  const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#0f1724">
<h2 style="margin:0 0 16px;font-size:18px">New demo request from the EQIP website</h2>
<table cellpadding="8" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#646b78;vertical-align:top;white-space:nowrap">${k}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`,
    )
    .join("")}</table>
<p style="color:#646b78">Reply to this email to respond to ${escapeHtml(s.name)}.</p></div>`;

  const client = new EmailClient(connection);
  const poller = await client.beginSend({
    senderAddress: from,
    recipients: { to: to.map((address) => ({ address })) },
    replyTo: [{ address: s.email, displayName: s.name }],
    content: { subject: `Demo request: ${s.name}, ${s.company}`, plainText, html },
  });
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
  const to = (process.env.DEMO_REQUEST_EMAIL_TO ?? "")
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);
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
    console.info("[demo-request] No delivery configured (set DEMO_REQUEST_EMAIL_TO); logging instead:", submission);
    return Response.json({ ok: true, delivered: "log" });
  }
  console.error("[demo-request] No delivery configured; request not delivered.");
  return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
}
