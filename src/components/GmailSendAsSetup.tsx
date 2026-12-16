"use client";

import { useEffect, useState } from "react";
import { Check, CheckCircle2, Clock, Copy, ShieldCheck } from "lucide-react";
import { SITE_CONTACT } from "@/data/tuppaman";

interface EmailStatusResponse {
  ok: boolean;
  domain: string;
  address: string;
  resendConfigured: boolean;
  brevoConfigured: boolean;
  webhookConfigured: boolean;
  dns: {
    mxReady: boolean;
    spfReady: boolean;
    dmarcReady: boolean;
    dkimReady: boolean;
  };
}

interface SmtpField {
  id: string;
  label: string;
  value: string;
  note: string;
}

function buildSmtpFields(
  provider: "resend" | "brevo",
  mailbox: "contact" | "tangi"
): SmtpField[] {
  const displayName = mailbox === "tangi" ? "Tangi Iigonda" : "Tuppaman";
  const emailAddress =
    mailbox === "tangi" ? "tangi@tpm.tangison.com" : SITE_CONTACT.email;

  if (provider === "resend") {
    return [
      { id: "r-name", label: "Display Name", value: displayName, note: "Shown to recipients in Gmail & Outlook" },
      { id: "r-email", label: "Email Address", value: emailAddress, note: "Forwards inbound mail to thanksiigonda@gmail.com" },
      { id: "r-host", label: "SMTP Server", value: "smtp.resend.com", note: "Use TLS or SSL encrypted transport" },
      { id: "r-port", label: "Port (SSL / TLS)", value: "465", note: "465 (SSL) recommended in Gmail; 587 (TLS) also supported" },
      { id: "r-user", label: "Username", value: "resend", note: "Exact literal string required by Resend SMTP" },
      { id: "r-pass", label: "Password", value: "Paste your verified Resend API key", note: "Full-access or sending key for tpm.tangison.com" },
    ];
  }

  return [
    { id: "b-name", label: "Display Name", value: displayName, note: mailbox === "tangi" ? "Verified sender ID 16 on Brevo" : "Verified sender ID 15 on Brevo" },
    { id: "b-email", label: "Email Address", value: emailAddress, note: "Authenticated on tpm.tangison.com; forwards to thanksiigonda@gmail.com" },
    { id: "b-host", label: "SMTP Server", value: "smtp-relay.brevo.com", note: "Brevo SMTP relay host" },
    { id: "b-port", label: "Port (TLS)", value: "587", note: "Secured connection using TLS in Gmail" },
    { id: "b-user", label: "Username", value: "c2af72001@smtp-brevo.com", note: "Tangison Brevo SMTP login identifier" },
    { id: "b-pass", label: "Password", value: "Paste your Brevo SMTP relay key", note: "Generated under Brevo SMTP & API settings (distinct from the REST API key)" },
  ];
}

const DNS_RECORDS = [
  {
    id: "dns-mx",
    type: "MX",
    host: "tpm.tangison.com",
    value: "route1.mx.cloudflare.net (plus route2 / route3)",
    purpose: "Cloudflare Email Routing to thanksiigonda@gmail.com",
  },
  {
    id: "dns-spf",
    type: "TXT (SPF)",
    host: "tpm.tangison.com",
    value: "v=spf1 include:_spf.mx.cloudflare.net include:amazonses.com include:spf.brevo.com ~all",
    purpose: "Authorizes Cloudflare Routing, Resend, and Brevo",
  },
  {
    id: "dns-dmarc",
    type: "TXT (DMARC)",
    host: "_dmarc.tpm.tangison.com",
    value: "v=DMARC1; p=none; rua=mailto:rua@dmarc.brevo.com,mailto:tangi@tangison.com",
    purpose: "Alignment & deliverability reporting",
  },
  {
    id: "dns-dkim-resend",
    type: "TXT (DKIM)",
    host: "resend._domainkey.tpm.tangison.com",
    value: "Configured in Cloudflare (Resend RSA key)",
    purpose: "Cryptographic signing for Resend SMTP/API",
  },
  {
    id: "dns-dkim-brevo",
    type: "CNAME (DKIM)",
    host: "brevo1._domainkey.tpm.tangison.com",
    value: "b1.tpm-tangison-com.dkim.brevo.com",
    purpose: "Cryptographic signing for Brevo SMTP/API",
  },
] as const;

export function GmailSendAsSetup() {
  const [provider, setProvider] = useState<"resend" | "brevo">("resend");
  const [mailbox, setMailbox] = useState<"contact" | "tangi">("contact");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [status, setStatus] = useState<EmailStatusResponse | null>(null);

  useEffect(() => {
    let active = true;
    fetch("/api/email/status")
      .then((res) => (res.ok ? res.json() : null))
      .then((data: EmailStatusResponse | null) => {
        if (active && data?.ok) setStatus(data);
      })
      .catch(() => null);
    return () => {
      active = false;
    };
  }, []);

  async function copyValue(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable
    }
  }

  const fields = buildSmtpFields(provider, mailbox);
  const activeAddress = mailbox === "tangi" ? "tangi@tpm.tangison.com" : SITE_CONTACT.email;

  return (
    <div className="space-y-10">
      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-ui-sm font-semibold text-[var(--accent)]">
              <ShieldCheck className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Gmail &ldquo;Send Mail As&rdquo; SMTP Configuration</span>
            </div>
            <h3 className="font-display text-heading font-semibold text-[var(--ink)]">
              Send &amp; reply as {activeAddress} from Gmail.
            </h3>
            <p className="text-ui-sm text-[var(--ink-muted)]">
              Both contact@tpm.tangison.com and tangi@tpm.tangison.com forward inbound mail to thanksiigonda@gmail.com.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Mailbox alias selector"
              className="inline-flex flex-wrap max-w-full rounded-full bg-[var(--surface)] p-1 border border-[var(--border)]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mailbox === "contact"}
                onClick={() => setMailbox("contact")}
                className={`rounded-full px-3 sm:px-4 py-1.5 text-ui-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 cursor-pointer ${
                  mailbox === "contact"
                    ? "bg-[var(--accent)] text-[var(--surface-elevated)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                contact@tpm
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mailbox === "tangi"}
                onClick={() => setMailbox("tangi")}
                className={`rounded-full px-3 sm:px-4 py-1.5 text-ui-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 cursor-pointer ${
                  mailbox === "tangi"
                    ? "bg-[var(--accent)] text-[var(--surface-elevated)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                tangi@tpm
              </button>
            </div>

            <div
              role="tablist"
              aria-label="SMTP provider selector"
              className="inline-flex flex-wrap max-w-full rounded-full bg-[var(--surface)] p-1 border border-[var(--border)] shrink-0"
            >
              <button
                type="button"
                role="tab"
                aria-selected={provider === "resend"}
                onClick={() => setProvider("resend")}
                className={`rounded-full px-3 sm:px-4 py-1.5 text-ui-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 cursor-pointer ${
                  provider === "resend"
                    ? "bg-[var(--ink)] text-[var(--on-dark)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                Resend SMTP (Primary)
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={provider === "brevo"}
                onClick={() => setProvider("brevo")}
                className={`rounded-full px-3 sm:px-4 py-1.5 text-ui-sm font-medium whitespace-nowrap transition-[background-color,color] duration-150 cursor-pointer ${
                  provider === "brevo"
                    ? "bg-[var(--ink)] text-[var(--on-dark)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
                }`}
              >
                Brevo SMTP (Backup)
              </button>
            </div>
          </div>
        </div>

        {status && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-ui-sm">
            {[
              { label: "Inbound MX", ready: status.dns.mxReady },
              { label: "SPF Record", ready: status.dns.spfReady },
              { label: "DKIM Signing", ready: status.dns.dkimReady },
              { label: "DMARC Policy", ready: status.dns.dmarcReady },
            ].map((item) => (
              <div
                key={item.label}
                className={`flex items-center gap-2 rounded-[var(--radius-md)] border px-3.5 py-2.5 ${
                  item.ready
                    ? "border-[var(--semantic-success-border)] bg-[var(--semantic-success-bg)]"
                    : "border-[var(--semantic-warning-border)] bg-[var(--semantic-warning-bg)]"
                }`}
              >
                {item.ready ? (
                  <CheckCircle2
                    className="w-4 h-4 shrink-0 text-[var(--semantic-success)]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                ) : (
                  <Clock
                    className="w-4 h-4 shrink-0 text-[var(--semantic-warning)]"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                )}
                <span className="font-medium text-[var(--ink)]">
                  {item.label}:{" "}
                  <span
                    className={
                      item.ready
                        ? "font-semibold text-[var(--semantic-success)]"
                        : "font-semibold text-[var(--semantic-warning)]"
                    }
                  >
                    {item.ready ? "Active" : "Pending"}
                  </span>
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {fields.map((field) => {
            const isCopied = copiedId === field.id;
            return (
              <div
                key={field.id}
                className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg)] p-4 flex items-start justify-between gap-4"
              >
                <div className="min-w-0 space-y-1">
                  <p className="text-ui-sm font-semibold text-[var(--accent)]">{field.label}</p>
                  <p className="font-display text-body font-semibold text-[var(--ink)] break-all select-all">
                    {field.value}
                  </p>
                  <p className="text-ui-sm text-[var(--ink-muted)]">{field.note}</p>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue(field.id, field.value)}
                  aria-label={`Copy ${field.label}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-3.5 py-1.5 text-ui-sm font-medium text-[var(--ink)] transition-[border-color,background-color,color] duration-150 hover:border-[var(--ink)] shrink-0 cursor-pointer"
                >
                  {isCopied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[var(--semantic-success)]" aria-hidden="true" />
                      <span className="text-[var(--semantic-success)] font-semibold">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        <div className="border-t border-[var(--border)] pt-5 grid grid-cols-1 md:grid-cols-3 gap-5 text-ui-sm text-[var(--ink-muted)]">
          <div>
            <span className="font-semibold text-[var(--ink)] block mb-1">1. Open Gmail Settings</span>
            Go to Settings, See all settings, Accounts and Import, then click Add another email address.
          </div>
          <div>
            <span className="font-semibold text-[var(--ink)] block mb-1">2. Enter Tuppaman SMTP</span>
            Enter Name &amp; {SITE_CONTACT.email}, keep &ldquo;Treat as an alias&rdquo; checked, then paste the host, port, username, and key above.
          </div>
          <div>
            <span className="font-semibold text-[var(--ink)] block mb-1">3. Confirm Inbox Forward</span>
            Gmail sends a confirmation link to {activeAddress}, which Cloudflare Email Routing forwards straight into thanksiigonda@gmail.com.
          </div>
        </div>
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <p className="text-ui-sm font-semibold text-[var(--accent)]">Cloudflare DNS Architecture</p>
          <h3 className="font-display text-body font-semibold text-[var(--ink)]">
            Active mail &amp; authentication records on tpm.tangison.com
          </h3>
        </div>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {DNS_RECORDS.map((rec) => {
            const isHostCopied = copiedId === `${rec.id}-host`;
            const isValCopied = copiedId === `${rec.id}-val`;
            return (
              <div
                key={rec.id}
                className="py-4 grid grid-cols-1 lg:grid-cols-12 gap-4 items-center text-ui-sm"
              >
                <div className="lg:col-span-2 font-semibold text-[var(--accent)]">{rec.type}</div>
                <div className="lg:col-span-3 flex items-center justify-between gap-2 min-w-0">
                  <span className="font-medium text-[var(--ink)] truncate">{rec.host}</span>
                  <button
                    type="button"
                    onClick={() => copyValue(`${rec.id}-host`, rec.host)}
                    aria-label={`Copy host ${rec.host}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-ui-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] shrink-0 cursor-pointer"
                  >
                    {isHostCopied ? <Check className="w-3 h-3 text-[var(--semantic-success)]" /> : <Copy className="w-3 h-3 text-[var(--accent)]" />}
                    <span className={isHostCopied ? "text-[var(--semantic-success)] font-semibold" : ""}>
                      {isHostCopied ? "Copied" : "Host"}
                    </span>
                  </button>
                </div>
                <div className="lg:col-span-4 flex items-center justify-between gap-2 min-w-0">
                  <span className="text-[var(--ink-muted)] truncate">{rec.value}</span>
                  <button
                    type="button"
                    onClick={() => copyValue(`${rec.id}-val`, rec.value)}
                    aria-label={`Copy value for ${rec.host}`}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-2.5 py-1 text-ui-sm font-medium text-[var(--ink)] hover:border-[var(--ink)] shrink-0 cursor-pointer"
                  >
                    {isValCopied ? <Check className="w-3 h-3 text-[var(--semantic-success)]" /> : <Copy className="w-3 h-3 text-[var(--accent)]" />}
                    <span className={isValCopied ? "text-[var(--semantic-success)] font-semibold" : ""}>
                      {isValCopied ? "Copied" : "Value"}
                    </span>
                  </button>
                </div>
                <div className="lg:col-span-3 text-[var(--ink-muted)]">{rec.purpose}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
