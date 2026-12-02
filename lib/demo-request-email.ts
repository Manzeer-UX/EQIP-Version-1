import type { EmailMessage } from "@azure/communication-email";

/** Inboxes that receive demo requests. DEMO_REQUEST_EMAIL_TO, when set, replaces this list. */
export const DEMO_REQUEST_RECIPIENTS = [
  "kauramohit@mooglelabs.com",
  "ganeshverma@mooglelabs.com",
  "eqipqa.ai@gmail.com",
] as const;

export type DemoRequest = {
  name: string;
  email: string;
  company: string;
  phone: string;
  message: string;
};

export function buildDemoRequestEmail({
  request,
  senderAddress,
  recipients,
}: {
  request: DemoRequest;
  senderAddress: string;
  recipients: readonly string[];
}): EmailMessage {
  const rows = [
    ["Name", request.name],
    ["Email", request.email],
    ["Company", request.company],
    ["Phone", request.phone || "-"],
    ["Message", request.message || "-"],
  ] as const;

  return {
    senderAddress,
    recipients: {
      to: recipients.map((address) => ({ address, displayName: "EQIP Demo Lead" })),
    },
    replyTo: [{ address: request.email, displayName: request.name }],
    content: {
      subject: "New EQIP demo request",
      plainText: rows.map(([label, value]) => `${label}: ${value}`).join("\n"),
      html: `
        <div style="margin:0;padding:28px;background:#070a12;color:#f8fafc;font-family:Arial,sans-serif;">
          <div style="max-width:640px;margin:0 auto;border:1px solid rgba(148,163,184,0.22);border-radius:14px;background:#0f1724;overflow:hidden;">
            <div style="padding:24px;border-bottom:1px solid rgba(148,163,184,0.18);background:linear-gradient(135deg,rgba(56,189,248,0.18),rgba(52,211,153,0.08));">
              <p style="margin:0 0 8px;color:#38bdf8;font-size:12px;font-weight:700;letter-spacing:0.14em;text-transform:uppercase;">EQIP Demo Request</p>
              <h1 style="margin:0;color:#ffffff;font-size:26px;line-height:1.25;">New contact form submission</h1>
            </div>
            <div style="padding:24px;">
              ${rows
                .map(
                  ([label, value]) => `
                    <div style="padding:14px 0;border-bottom:1px solid rgba(148,163,184,0.14);">
                      <p style="margin:0 0 5px;color:#9aa8bd;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;">${escapeHtml(label)}</p>
                      <p style="margin:0;color:#f8fafc;font-size:16px;line-height:1.6;white-space:pre-wrap;">${escapeHtml(value)}</p>
                    </div>
                  `,
                )
                .join("")}
            </div>
          </div>
        </div>
      `,
    },
    disableUserEngagementTracking: true,
  };
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!,
  );
}
