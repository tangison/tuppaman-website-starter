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
    "Official Tuppaman communication system, Namib Red Sand palette, typography tokens, partner lockups, and live email specimens for contact@tpm.tangison.com.",
  alternates: {
    canonical: "/brand",
  },
};

const PALETTE_SWATCHES = [
  { name: "Namib Bone", hex: "#F6F4EF", role: "Primary editorial canvas", darkText: true },
  { name: "Limestone Linen", hex: "#ECEAE3", role: "Secondary quiet surface", darkText: true },
  { name: "Namib Espresso", hex: "#140700", role: "Primary ink & dark rail", darkText: false },
  { name: "Namib Red Sand", hex: "#9E3B24", role: "Primary brand accent", darkText: false },
  { name: "Oxide Highlight", hex: "#D6765C", role: "Accent on espresso darks", darkText: false },
] as const;

export default function BrandKitPage() {
  return (
    <>
      <SubpageHero
        title="tpm.tangison.com Brand & Email Kit."
        description="Unified email stationery, visual tokens, and partner lockups for AI-first project delivery across Namibia."
        maxTitleWidthClass="max-w-[18ch]"
        backgroundImage="/images/tangison_agribusiness.jpg"
        backgroundAlt="Tuppaman agribusiness greenhouse and cold-chain facility project study"
        action={
          <a
            href={COMPANY_IDENTITY.capabilityStatementPdf}
            download="Tuppaman_Company_Profile_Capability_Statement_2027.pdf"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--bg)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--ink)] transition-[background-color,color] duration-200 hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)] whitespace-nowrap shrink-0"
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
              <div className="lg:col-span-7 space-y-2">
                <p className="text-ui-sm font-semibold text-[var(--accent)]">
                  Live HTML Email Specimens
                </p>
                <h2 className="text-heading font-semibold text-[var(--ink)]">
                  Dispatched from {SITE_CONTACT.email}.
                </h2>
              </div>
              <p className="lg:col-span-5 text-ui-sm text-[var(--ink-muted)]">
                Every enquiry and readiness brief renders using strict Namib Red Sand and espresso tokens matching the web platform.
              </p>
            </div>

            <BrandEmailPreview />
          </ScrollCraftBand>

          <ScrollCraftBand variant="rule" className="space-y-8">
            <GmailSendAsSetup />
          </ScrollCraftBand>

          <ScrollCraftBand variant="rule" className="space-y-8">
            <div className="space-y-2">
              <p className="text-ui-sm font-semibold text-[var(--accent)]">
                Color Architecture
              </p>
              <h2 className="text-heading font-semibold text-[var(--ink)]">
                Zero teal. Disciplined desert palette.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {PALETTE_SWATCHES.map((swatch) => (
                <div
                  key={swatch.hex}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] overflow-hidden bg-[var(--surface-elevated)]"
                >
                  <div
                    style={{ backgroundColor: swatch.hex }}
                    className="h-24 w-full border-b border-[var(--border)]"
                  />
                  <div className="p-4 space-y-1">
                    <p className="font-display text-body font-semibold text-[var(--ink)]">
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
              <p className="text-ui-sm font-semibold text-[var(--accent)]">
                Identity &amp; Partner Lockups
              </p>
              <h2 className="text-heading font-semibold text-[var(--ink)]">
                Monochrome clarity on light and dark ground.
              </h2>
              <p className="text-body text-[var(--ink-muted)] max-w-[42ch]">
                Two grotesk sans families: Plus Jakarta Sans for headings and Manrope for technical copy and tabular figures.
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
