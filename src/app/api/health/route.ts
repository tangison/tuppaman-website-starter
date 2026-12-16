import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  const resendConfigured = Boolean(process.env.RESEND_API_KEY?.trim());
  const brevoConfigured = Boolean(process.env.BREVO_API_KEY?.trim());

  return NextResponse.json(
    {
      ok: true,
      service: "tuppaman-web",
      timestamp: new Date().toISOString(),
      dispatchReady: resendConfigured || brevoConfigured,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}
