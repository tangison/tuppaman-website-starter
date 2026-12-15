"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { COMPANY_IDENTITY, SITE_CONTACT } from "@/data/tuppaman";
import { buildClientReceiptEmail, buildTeamBriefEmail, EMAIL_BRAND_TOKENS } from "@/lib/emailTemplate";

const SAMPLE_ENQUIRY = {
  mode: "assessment" as const,
  name: "Andreas Shilongo",
  phone: "+264 81 402 8810",
  email: "andreas@erongoholdings.na",
  projectType: "Industrial & Logistics",
  objective: "Establish a commercial or industrial facility",
  region: "Walvis Bay, Swakopmund & Erongo",
  investment: "N$10 million to N$20 million",
  siteStatus: "Site secured",
  fundingStatus: "Capital approved",
  teamStatus: "Consultants appointed only",
  targetDate: "Q4 2027",
  recommendationTitle: "End-to-End Management & AI Programme Control",
  message:
    "2,400 sqm cold-storage warehouse along the Walvis Bay port corridor requiring single-point client governance, contractor tender comparison, and weekly forecast control.",
};

export function BrandEmailPreview() {
  const [templateView, setTemplateView] = useState<"intake" | "receipt">("intake");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const briefEmail = buildTeamBriefEmail(SAMPLE_ENQUIRY, "");
  const receiptEmail = buildClientReceiptEmail(SAMPLE_ENQUIRY, "");
  const current = templateView === "intake" ? briefEmail : receiptEmail;

  async function copyText(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div
          role="tablist"
          aria-label="Email template preview mode"
          className="inline-flex rounded-full bg-[var(--surface)] p-1 border border-[var(--border)] self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={templateView === "intake"}
            onClick={() => setTemplateView("intake")}
            className={`rounded-full px-4 py-1.5 text-ui-sm font-medium transition-[background-color,color] duration-150 cursor-pointer ${
              templateView === "intake"
                ? "bg-[var(--ink)] text-[var(--on-dark)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Team Intake Specimen
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={templateView === "receipt"}
            onClick={() => setTemplateView("receipt")}
            className={`rounded-full px-4 py-1.5 text-ui-sm font-medium transition-[background-color,color] duration-150 cursor-pointer ${
              templateView === "receipt"
                ? "bg-[var(--ink)] text-[var(--on-dark)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Client Receipt Specimen
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => copyText("address", SITE_CONTACT.email)}
            className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-4 py-2 text-ui-sm font-medium text-[var(--ink)] transition-[border-color,background-color] duration-150 hover:border-[var(--ink)] cursor-pointer"
          >
            {copiedId === "address" ? (
              <>
                <Check className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Copied {SITE_CONTACT.email}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[var(--accent)]" aria-hidden="true" />
                <span>Copy {SITE_CONTACT.email}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => copyText("html", current.html)}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-4 py-2 text-ui-sm font-semibold text-[var(--on-dark)] transition-[background-color] duration-150 hover:bg-[var(--accent)] cursor-pointer"
          >
            {copiedId === "html" ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copied email HTML</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Copy template HTML</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-6 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-ui-sm border-b border-[var(--border)] pb-4">
          <div>
            <span className="text-[var(--ink-muted)] block">From</span>
            <span className="font-semibold text-[var(--ink)]">
              {COMPANY_IDENTITY.name} &lt;{EMAIL_BRAND_TOKENS.senderAddress}&gt;
            </span>
          </div>
          <div>
            <span className="text-[var(--ink-muted)] block">Domain</span>
            <span className="font-semibold text-[var(--ink)]">
              {EMAIL_BRAND_TOKENS.senderDomain}
            </span>
          </div>
          <div>
            <span className="text-[var(--ink-muted)] block">Subject</span>
            <span className="font-semibold text-[var(--ink)]">
              {current.subject}
            </span>
          </div>
        </div>

        <iframe
          title={`Tuppaman email specimen: ${templateView}`}
          srcDoc={current.html}
          sandbox=""
          className="w-full h-[640px] rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg)]"
        />
      </div>
    </div>
  );
}
