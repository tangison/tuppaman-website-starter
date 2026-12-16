import type { Metadata } from "next";
import { Download } from "lucide-react";
import { COMPANY_IDENTITY, SITE_CONTACT } from "@/data/tuppaman";
import { SubpageHero } from "@/components/SubpageHero";
import { ScrollCraftBand } from "@/components/ScrollCraftBand";
import { BrandEmailPreview } from "@/components/BrandEmailPreview";
import { GmailSendAsSetup } from "@/components/GmailSendAsSetup";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TuppamanLogo } from "@/components/TuppamanLogo";
import { TangisonLogo } from "@/components/TangisonLogo";
import { MendozerLogo } from "@/components/MendozerLogo";

export const metadata: Metadata = {
  title: "Email & Brand Kit · tpm.tangison.com",
  description:
    "Official Tuppaman communication system, Tuppaman Crimson palette, typography tokens, partner lockups, and live email specimens for contact@tpm.tangison.com.",
  alternates: {
    canonical: "/brand",
  },
};

const PALETTE_SWATCHES = [
  { name: "Warm Bone", hex: "#F6F4EF", role: "60% Editorial canvas", darkText: true },
  { name: "Limestone Linen", hex: "#ECEAE3", role: "30% Structural surface", darkText: true },
  { name: "Espresso Ink", hex: "#140700", role: "Primary ink & dark rail", darkText: false },
  { name: "Tuppaman Crimson", hex: "#C8102E", role: "10% Real red CTA accent", darkText: false },
  { name: "Vivid Crimson", hex: "#F24848", role: "Real red on espresso dark", darkText: false },
  { name: "Verified Emerald", hex: "#166534", role: "Semantic success state", darkText: false },
  { name: "Signal Cobalt", hex: "#1D4ED8", role: "AI readiness & info state", darkText: false },
] as const;

export default function BrandKitPage() {
  return (
    <>
      <SubpageHero
        title="tpm.tangison.com Brand & Email Kit."
        description="Official email specimens, color tokens, and partner lockups."
        maxTitleWidthClass="max-w-[18ch]"
        backgroundImage="/images/tangison_agribusiness.jpg"
        backgroundAlt="Tuppaman agribusiness greenhouse and cold-chain facility project study"
        action={
          <a
            href={COMPANY_IDENTITY.capabilityStatementPdf}
            download="Tuppaman_Company_Profile_Capability_Statement_2027.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--surface-elevated)] transition-[background-color,color] duration-200 hover:bg-[var(--bg)] hover:text-[var(--ink)] whitespace-nowrap shrink-0"
          >
            <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Capability Statement PDF</span>
          </a>
        }
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Email & Brand Kit"
        currentPath="/brand"
      />

      <section className="section-pad">
        <div className="wrap space-y-20">
          <ScrollCraftBand className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <h2 className="lg:col-span-6 text-heading font-semibold text-[var(--ink)]">
                Dispatched from {SITE_CONTACT.email}.
              </h2>
              <p className="lg:col-span-6 text-ui-sm text-[var(--ink-muted)]">
                Live Tuppaman Crimson HTML specimens aligned with the web system.
              </p>
            </div>

            <BrandEmailPreview />
          </ScrollCraftBand>

          <ScrollCraftBand variant="rule" className="space-y-8">
            <GmailSendAsSetup />
          </ScrollCraftBand>

          <ScrollCraftBand variant="rule" className="space-y-8">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              Color tokens.
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
              {PALETTE_SWATCHES.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden bg-[var(--surface-elevated)]"
                >
                  <div
                    style={{ backgroundColor: swatch.hex }}
                    className="h-20 w-full border-b border-[var(--border)]"
                  />
                  <div className="p-3.5 space-y-1">
                    <p className="font-display text-ui-sm font-semibold text-[var(--ink)]">
                      {swatch.name}
                    </p>
                    <p className="text-ui-sm font-semibold tabular text-[var(--accent)]">
                      {swatch.hex}
                    </p>
                    <p className="text-ui-sm text-[var(--ink-muted)]">{swatch.role}</p>
                  </div>
                </div>
              ))}
            </div>
          </ScrollCraftBand>

          <ScrollCraftBand className="grid grid-cols-1 lg:grid-cols-12 gap-10 border-t border-[var(--border)] pt-12 items-start">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="text-heading font-semibold text-[var(--ink)]">
                Partner lockups &amp; typography.
              </h2>
              <p className="text-body text-[var(--ink-muted)] max-w-[40ch]">
                Plus Jakarta Sans headings paired with Manrope body and tabular figures.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 gap-6">
              <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
                <TuppamanLogo tone="light" size="md" />
                <span aria-hidden="true" className="text-[var(--accent)] font-semibold">×</span>
                <TangisonLogo tone="light" size="md" />
                <span aria-hidden="true" className="text-[var(--accent)] font-semibold">×</span>
                <MendozerLogo tone="light" size="md" />
              </div>

              <div className="rounded-[var(--radius-md)] bg-[var(--surface-dark)] p-6 sm:p-8 flex flex-wrap items-center justify-between gap-6">
                <TuppamanLogo tone="dark" size="md" />
                <span aria-hidden="true" className="text-[var(--accent-on-dark)] font-semibold">×</span>
                <TangisonLogo tone="dark" size="md" />
                <span aria-hidden="true" className="text-[var(--accent-on-dark)] font-semibold">×</span>
                <MendozerLogo tone="dark" size="md" />
              </div>
            </div>
          </ScrollCraftBand>
        </div>
      </section>
    </>
  );
}
