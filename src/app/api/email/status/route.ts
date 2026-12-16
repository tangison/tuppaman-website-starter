import dns from "node:dns/promises";
import { NextResponse } from "next/server";
import { EMAIL_BRAND_TOKENS } from "@/lib/emailTemplate";

export const dynamic = "force-dynamic";

async function resolveTxtWithFallback(hostname: string): Promise<string[]> {
  try {
    const records = await dns.resolveTxt(hostname);
    const joined = records.map((entry) => entry.join("")).filter(Boolean);
    if (joined.length > 0) return joined;
  } catch {
    // Fall back to Cloudflare DoH below
  }

  try {
    const res = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(hostname)}&type=TXT`,
      { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(2500) }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as { Answer?: Array<{ data?: string }> };
    return (data.Answer || [])
      .map((a) => (a.data || "").replace(/^"|"$/g, ""))
      .filter(Boolean);
  } catch {
    return [];
  }
}

async function resolveMxWithFallback(hostname: string): Promise<string[]> {
  try {
    const records = await dns.resolveMx(hostname);
    const hosts = records.map((r) => r.exchange).filter(Boolean);
    if (hosts.length > 0) return hosts;
  } catch {
    // Fall back to Cloudflare DoH below
  }

  try {
    const res = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(hostname)}&type=MX`,
      { headers: { accept: "application/dns-json" }, signal: AbortSignal.timeout(2500) }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as { Answer?: Array<{ data?: string }> };
    return (data.Answer || []).map((a) => a.data || "").filter(Boolean);
  } catch {
    return [];
  }
}

export async function GET() {
  const domain = EMAIL_BRAND_TOKENS.senderDomain;

  const [mxHosts, flatTxt, flatDmarc, flatDkim] = await Promise.all([
    resolveMxWithFallback(domain),
    resolveTxtWithFallback(domain),
    resolveTxtWithFallback(`_dmarc.${domain}`),
    resolveTxtWithFallback(`resend._domainkey.${domain}`),
  ]);

  return NextResponse.json({
    ok: true,
    domain,
    address: EMAIL_BRAND_TOKENS.senderAddress,
    resendConfigured: Boolean(process.env.RESEND_API_KEY?.trim()),
    brevoConfigured: Boolean(process.env.BREVO_API_KEY?.trim()),
    webhookConfigured: Boolean(process.env.RESEND_WEBHOOK_SECRET?.trim()),
    dns: {
      mxReady: mxHosts.some(
        (host) => host.includes("mx.cloudflare.net") || host.includes("forge.rmta.net")
      ),
      spfReady: flatTxt.some((t) => t.includes("v=spf1")),
      dmarcReady: flatDmarc.some((t) => t.includes("v=DMARC1")),
      dkimReady: flatDkim.some((t) => t.includes("p=")),
    },
  });
}
