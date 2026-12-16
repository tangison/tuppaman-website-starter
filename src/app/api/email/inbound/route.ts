import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { escapeHtml } from "@/lib/emailTemplate";
import { parseRecipientList } from "@/lib/enquiryValidation";

interface ResendWebhookPayload {
  type?: string;
  data?: {
    email_id?: string;
    from?: string;
    to?: string[];
    subject?: string;
  };
}

interface ResendReceivedEmail {
  id?: string;
  from?: string;
  to?: string[];
  subject?: string;
  html?: string | null;
  text?: string | null;
}

function verifyWebhookSignature(
  rawBody: string,
  headers: Headers,
  secret: string
): boolean {
  const msgId = headers.get("svix-id") || "";
  const timestamp = headers.get("svix-timestamp") || "";
  const signatures = headers.get("svix-signature") || "";
  if (!msgId || !timestamp || !signatures || !secret) return false;

  const tsNum = Number(timestamp);
  if (!Number.isFinite(tsNum) || Math.abs(Date.now() / 1000 - tsNum) > 600) {
    return false;
  }

  const secretKey = secret.startsWith("whsec_") ? secret.slice(6) : secret;
  const keyBytes = Buffer.from(secretKey, "base64");
  const signedPayload = `${msgId}.${timestamp}.${rawBody}`;
  const expected = crypto
    .createHmac("sha256", keyBytes)
    .update(signedPayload)
    .digest("base64");

  const sigList = signatures.split(/\s+/);
  return sigList.some((entry) => {
    const [, value] = entry.split(",");
    if (!value) return false;
    try {
      return crypto.timingSafeEqual(Buffer.from(value), Buffer.from(expected));
    } catch {
      return false;
    }
  });
}

export async function POST(request: Request) {
  const rawBody = await request.text();
  const webhookSecret = process.env.RESEND_WEBHOOK_SECRET?.trim() || "";
  const resendKey = process.env.RESEND_API_KEY?.trim() || "";

  if (!resendKey) {
    return NextResponse.json({ ok: false, error: "Unconfigured" }, { status: 503 });
  }

  if (webhookSecret && !verifyWebhookSignature(rawBody, request.headers, webhookSecret)) {
    return NextResponse.json({ ok: false, error: "Invalid signature" }, { status: 401 });
  }

  let event: ResendWebhookPayload;
  try {
    event = JSON.parse(rawBody) as ResendWebhookPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  if (event.type !== "email.received" || !event.data?.email_id) {
    return NextResponse.json({ ok: true, ignored: true });
  }

  // Always verify and fetch full message directly from Resend API rather than trusting raw webhook body alone
  const receivedRes = await fetch(
    `https://api.resend.com/emails/receiving/${encodeURIComponent(event.data.email_id)}`,
    { headers: { Authorization: `Bearer ${resendKey}` } }
  );

  if (!receivedRes.ok) {
    return NextResponse.json({ ok: false, error: "Could not load inbound email" }, { status: 502 });
  }

  const received = (await receivedRes.json()) as ResendReceivedEmail;
  const forwardToList = parseRecipientList(
    process.env.CONTACT_INBOX_EMAIL,
    "thanksiigonda@gmail.com",
    "tpm.tangison.com"
  );
  const fromSender = process.env.EMAIL_FROM?.trim() || "Tuppaman <contact@tpm.tangison.com>";

  const originalFrom = received.from || event.data.from || "unknown@sender";
  const originalSubject = received.subject || event.data.subject || "(No subject)";
  const originalTo = (received.to || event.data.to || []).join(", ");
  const mailboxTag = originalTo.toLowerCase().includes("tangi@")
    ? "tangi@tpm.tangison.com"
    : "tpm.tangison.com";

  const forwardRes = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${resendKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: fromSender,
      to: forwardToList,
      reply_to: originalFrom,
      subject: `[${mailboxTag}] ${originalSubject}`,
      html: `<div style="font-family:sans-serif;padding:16px;background:#f6f4ef;color:#140700;border-bottom:2px solid #9e3b24;margin-bottom:16px;font-size:13px;">
        <strong>Inbound mail to ${escapeHtml(originalTo || "contact@tpm.tangison.com")}</strong><br/>
        From: ${escapeHtml(originalFrom)}
      </div>
      ${received.html || `<pre style="white-space:pre-wrap;font-family:sans-serif;">${escapeHtml(received.text || "")}</pre>`}`,
      text: `Inbound mail to ${originalTo || "contact@tpm.tangison.com"}\nFrom: ${originalFrom}\n\n${received.text || ""}`,
    }),
  });

  if (!forwardRes.ok) {
    return NextResponse.json({ ok: false, error: "Forwarding failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true, forwarded: true });
}
