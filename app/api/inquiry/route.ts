import { NextResponse } from "next/server";

type InquiryPayload = {
  inquiryType?: string;
  name?: string;
  organisation?: string;
  email?: string;
  phone?: string;
  message?: string;
  consent?: boolean;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const allowedInquiryTypes = ["tender", "partnership", "technology", "research", "other"];

export async function POST(request: Request) {
  let payload: InquiryPayload;

  try {
    payload = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const name = (payload.name ?? "").trim();
  const email = (payload.email ?? "").trim();
  const message = (payload.message ?? "").trim();
  const consent = payload.consent === true;
  const inquiryType = (payload.inquiryType ?? "").trim();

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Name is required.";
  if (!email) errors.email = "Email is required.";
  else if (!emailPattern.test(email)) errors.email = "Email is invalid.";
  if (!message || message.length < 12) errors.message = "Message is too short.";
  if (!consent) errors.consent = "Consent is required.";
  if (!inquiryType || !allowedInquiryTypes.includes(inquiryType)) {
    errors.inquiryType = "Inquiry type is invalid.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ ok: false, errors }, { status: 400 });
  }

  // No live mail provider or CRM destination is connected in this build.
  // The submission is acknowledged locally so the form behaviour is testable.
  // Once a verified recipient is configured, route the payload to it here.
  if (process.env.NODE_ENV !== "production") {
    if (typeof console !== "undefined") {
      console.log("[inquiry] received", { inquiryType, name, organisation: payload.organisation, email, phone: payload.phone });
    }
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}

export async function GET() {
  return NextResponse.json(
    { ok: false, error: "Method not allowed. Use POST." },
    { status: 405, headers: { Allow: "POST" } }
  );
}
