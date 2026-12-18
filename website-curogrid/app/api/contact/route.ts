import { NextResponse } from "next/server";
import { SITE } from "@/lib/site";

/**
 * The book-demo, contact and hospital forms all post here.
 *
 * The rule: never report success unless the request actually went
 * somewhere. If delivery is not configured or fails, the form says so and
 * offers WhatsApp. A visible failure is recoverable; a lost lead is not.
 *
 * Delivery, in order:
 * 1. Email through ZeptoMail, the same account and verified curogrid.com
 *    domain the app uses for its own email (curogrid-backend,
 *    domains/notification/services/notification_service.py). Set in Vercel:
 *      ZEPTO_MAIL_TOKEN   the app's ZeptoMail "Send Mail" token (the same value)
 *      CONTACT_TO         optional, where requests go; default hello@curogrid.com
 *                         (several addresses: separate them with commas)
 *      CONTACT_FROM       optional, default care@curogrid.com (must be on the
 *                         ZeptoMail-verified domain)
 * 2. CONTACT_WEBHOOK_URL, if set: the same fields as JSON, for a sheet or a
 *    CRM. Both run when both are set; success means at least one arrived.
 */

const ZEPTO_URL = process.env.ZEPTO_API_URL || "https://api.zeptomail.in/v1.1/email";
const TO = (process.env.CONTACT_TO || SITE.email).split(",").map((a) => a.trim()).filter(Boolean);
const FROM = process.env.CONTACT_FROM || "care@curogrid.com";

const TOPIC_LABEL: Record<string, string> = {
  demo: "Demo request",
  hospital: "Hospital enquiry",
  contact: "Call-back request",
};

type Lead = {
  name: string;
  phone: string;
  message: string;
  clinic?: string;
  topic: string;
  page?: string;
  fromAd: boolean;
  receivedAt: string;
};

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function emailBody(lead: Lead) {
  const istTime = new Date(lead.receivedAt).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" });
  const digits = lead.phone.replace(/[^0-9]/g, "");
  const waNumber = digits.length === 10 ? `91${digits}` : digits;
  const rows: Array<[string, string]> = [
    ["Name", lead.name],
    ["Mobile", lead.phone],
    ...(lead.clinic ? ([["Clinic", lead.clinic]] as Array<[string, string]>) : []),
    ["Message", lead.message],
    ["Form", `${TOPIC_LABEL[lead.topic] ?? lead.topic}${lead.page ? ` (${lead.page})` : ""}`],
    ["Came from", lead.fromAd ? "A Google ad" : "The website"],
    ["Received", `${istTime} IST`],
  ];
  return `<div style="font-family:Arial,sans-serif;font-size:15px;color:#1f2933">
<p style="margin:0 0 16px">${escapeHtml(TOPIC_LABEL[lead.topic] ?? "Website enquiry")} from curogrid.com. Call back the same working day.</p>
<table cellpadding="6" style="border-collapse:collapse">
${rows.map(([k, v]) => `<tr><td style="color:#52606d;vertical-align:top;white-space:nowrap"><b>${k}</b></td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`).join("\n")}
</table>
<p style="margin:16px 0 0"><a href="tel:${escapeHtml(lead.phone)}">Call</a> &middot; <a href="https://wa.me/${waNumber}">WhatsApp</a></p>
</div>`;
}

async function sendEmail(lead: Lead, token: string) {
  const res = await fetch(ZEPTO_URL, {
    method: "POST",
    headers: {
      accept: "application/json",
      "content-type": "application/json",
      Authorization: `Zoho-enczapikey ${token}`,
    },
    body: JSON.stringify({
      from: { address: FROM, name: "Curogrid website" },
      to: TO.map((address) => ({ email_address: { address } })),
      subject: `${TOPIC_LABEL[lead.topic] ?? "Website enquiry"}: ${lead.name}${lead.clinic ? `, ${lead.clinic}` : ""}${lead.fromAd ? " [ad]" : ""}`,
      htmlbody: emailBody(lead),
    }),
  });
  if (!res.ok) console.error("[contact] ZeptoMail refused the email:", res.status, (await res.text()).slice(0, 300));
  return res.ok;
}

async function sendWebhook(lead: Lead, url: string) {
  const res = await fetch(url, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(lead) });
  if (!res.ok) console.error("[contact] webhook refused the request:", res.status);
  return res.ok;
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>;
  try {
    payload = (await request.json()) ?? {};
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  // Honeypot: a field people cannot see. A bot that fills it is told it
  // succeeded, so it does not retry in another shape.
  if (clean(payload.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(payload.name, 120);
  const phone = clean(payload.phone, 20);
  const message = clean(payload.message, 3000);
  if (name.length < 2) return NextResponse.json({ error: "name_required" }, { status: 400 });
  if (!/^[0-9+\s-]{10,15}$/.test(phone)) return NextResponse.json({ error: "phone_invalid" }, { status: 400 });
  if (message.length < 5) return NextResponse.json({ error: "message_required" }, { status: 400 });

  const lead: Lead = {
    name,
    phone,
    message,
    clinic: clean(payload.clinic, 200) || undefined,
    topic: clean(payload.topic, 40) || "contact",
    page: clean(payload.page, 200) || undefined,
    fromAd: payload.fromAd === true,
    receivedAt: new Date().toISOString(),
  };

  const token = process.env.ZEPTO_MAIL_TOKEN;
  const webhook = process.env.CONTACT_WEBHOOK_URL;
  if (!token && !webhook) {
    console.error("[contact] No delivery configured (ZEPTO_MAIL_TOKEN or CONTACT_WEBHOOK_URL); request NOT delivered.");
    return NextResponse.json({ error: "not_configured" }, { status: 501 });
  }

  const results = await Promise.all([
    token ? sendEmail(lead, token).catch(() => false) : Promise.resolve(false),
    webhook ? sendWebhook(lead, webhook).catch(() => false) : Promise.resolve(false),
  ]);
  if (!results.some(Boolean)) return NextResponse.json({ error: "delivery_failed" }, { status: 502 });

  return NextResponse.json({ ok: true });
}
