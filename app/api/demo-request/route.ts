/**
 * Receives "Request a Demo" submissions.
 *
 * Delivery: set DEMO_REQUEST_WEBHOOK_URL (e.g. in Vercel → Project → Settings → Environment Variables)
 * to any endpoint that accepts a JSON POST - Zapier, Make, a Slack/Teams incoming webhook, a CRM.
 * Without it, development servers log the request to the terminal so the form can be demoed;
 * production returns 503 so visitors are never told a request was sent when it was not.
 */

const LIMITS = { name: 120, email: 200, company: 160, phone: 40, message: 4000 } as const;
type Field = keyof typeof LIMITS;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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

  const submission = { ...data, source: "eqip-website", submittedAt: new Date().toISOString() };
  const webhook = process.env.DEMO_REQUEST_WEBHOOK_URL;

  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[demo-request] DEMO_REQUEST_WEBHOOK_URL not set; logging instead:", submission);
      return Response.json({ ok: true, delivered: "log" });
    }
    console.error("[demo-request] DEMO_REQUEST_WEBHOOK_URL is not configured; request not delivered.");
    return Response.json({ ok: false, error: "not_configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(submission),
    });
    if (!res.ok) throw new Error(`webhook responded ${res.status}`);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[demo-request] delivery failed:", err);
    return Response.json({ ok: false, error: "delivery_failed" }, { status: 502 });
  }
}
