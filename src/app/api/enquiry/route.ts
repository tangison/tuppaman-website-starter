import { NextResponse } from "next/server";
import { checkRateLimit, parseRecipientList, validateEnquiryPayload } from "@/lib/enquiryValidation";
import { buildClientReceiptEmail, buildTeamBriefEmail, EMAIL_BRAND_TOKENS } from "@/lib/emailTemplate";

async function sendViaResend(params: {
  apiKey: string;
  from: string;
  to: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from,
      to: params.to,
      reply_to: params.replyTo,
      subject: params.subject,
      html: params.html,
      text: params.text,
    }),
  });
  const body = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, id: (body as { id?: string }).id, body };
}

async function sendViaBrevo(params: {
  apiKey: string;
  fromEmail: string;
  fromName: string;
  toEmails: string[];
  replyTo?: string;
  subject: string;
  html: string;
  text: string;
}) {
  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: {
      "api-key": params.apiKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      sender: { email: params.fromEmail, name: params.fromName },
      to: params.toEmails.map((email) => ({ email })),
      replyTo: params.replyTo ? { email: params.replyTo } : undefined,
      subject: params.subject,
      htmlContent: params.html,
      textContent: params.text,
    }),
  });
  const body = await res.json().catch(() => ({}));
  return { ok: res.ok, status: res.status, id: (body as { messageId?: string }).messageId, body };
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, error: "Unsupported Content-Type. Expected application/json." },
      { status: 415 }
    );
  }

  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded ? forwarded.split(",")[0].trim() : request.headers.get("x-real-ip") || "unknown";

  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { ok: false, error: "Too many submissions from this connection. Please call 083 676 4338 or email contact@tpm.tangison.com directly." },
      {
        status: 429,
        headers: {
          "Retry-After": "900",
        },
      }
    );
  }

  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Malformed JSON body." }, { status: 400 });
  }

  const validated = validateEnquiryPayload(rawBody);
  if (!validated.ok) {
    return NextResponse.json({ ok: false, error: validated.error }, { status: 400 });
  }
  if (validated.isSpam) {
    return NextResponse.json({ ok: true, id: "accepted" }, { status: 200 });
  }

  const resendKey = process.env.RESEND_API_KEY?.trim() || "";
  const brevoKey = process.env.BREVO_API_KEY?.trim() || "";
  if (!resendKey && !brevoKey) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        error: "Direct email delivery is not configured in this environment. Use your mail app or WhatsApp below.",
      },
      { status: 503 }
    );
  }

  const baseUrl = process.env.APP_URL?.trim() || EMAIL_BRAND_TOKENS.webPrimary;
  const fromAddress = process.env.EMAIL_FROM?.trim() || `Tuppaman <${EMAIL_BRAND_TOKENS.senderAddress}>`;
  const inboxEmails = parseRecipientList(process.env.CONTACT_INBOX_EMAIL);

  const teamEmail = buildTeamBriefEmail(validated.data, baseUrl);
  const replyTo = validated.data.email || EMAIL_BRAND_TOKENS.senderAddress;

  if (resendKey) {
    const primaryResult = await sendViaResend({
      apiKey: resendKey,
      from: fromAddress,
      to: inboxEmails,
      replyTo,
      subject: teamEmail.subject,
      html: teamEmail.html,
      text: teamEmail.text,
    });

    if (primaryResult.ok) {
      if (validated.data.email) {
        const receipt = buildClientReceiptEmail(validated.data, baseUrl);
        await sendViaResend({
          apiKey: resendKey,
          from: fromAddress,
          to: [validated.data.email],
          replyTo: EMAIL_BRAND_TOKENS.senderAddress,
          subject: receipt.subject,
          html: receipt.html,
          text: receipt.text,
        }).catch(() => null);
      }

      return NextResponse.json({
        ok: true,
        provider: "resend",
        id: primaryResult.id || "sent",
        receiptSent: Boolean(validated.data.email),
      });
    }
  }

  if (brevoKey) {
    const fallbackResult = await sendViaBrevo({
      apiKey: brevoKey,
      fromEmail: EMAIL_BRAND_TOKENS.senderAddress,
      fromName: "Tuppaman",
      toEmails: inboxEmails,
      replyTo,
      subject: teamEmail.subject,
      html: teamEmail.html,
      text: teamEmail.text,
    });

    if (fallbackResult.ok) {
      if (validated.data.email) {
        const receipt = buildClientReceiptEmail(validated.data, baseUrl);
        await sendViaBrevo({
          apiKey: brevoKey,
          fromEmail: EMAIL_BRAND_TOKENS.senderAddress,
          fromName: "Tuppaman",
          toEmails: [validated.data.email],
          replyTo: EMAIL_BRAND_TOKENS.senderAddress,
          subject: receipt.subject,
          html: receipt.html,
          text: receipt.text,
        }).catch(() => null);
      }

      return NextResponse.json({
        ok: true,
        provider: "brevo",
        id: fallbackResult.id || "sent",
        receiptSent: Boolean(validated.data.email),
      });
    }
  }

  return NextResponse.json(
    {
      ok: false,
      error: "Could not dispatch automated email right now. Use email draft or WhatsApp below.",
    },
    { status: 502 }
  );
}
