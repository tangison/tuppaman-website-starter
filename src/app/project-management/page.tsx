import type { Metadata } from "next";
import { SubpageHero } from "@/components/SubpageHero";
import { SectorSlider } from "@/components/SectorSlider";
import { SectorMasonry } from "@/components/SectorMasonry";
import { ScrollCraftBand } from "@/components/ScrollCraftBand";
import { HeroEnquiryButton } from "@/components/HeroEnquiryButton";
import { DeliverySequence } from "@/components/DeliverySequence";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingSection } from "@/components/ClosingSection";

export const metadata: Metadata = {
  title: "Industries & Delivery",
  description:
    "AI-first project management and advisory across eight Namibian industries from concept to operation.",
  alternates: {
    canonical: "/project-management",
  },
};

export default function ProjectManagementPage() {
  return (
    <>
      <SubpageHero
        title="Eight industries. Across Namibia."
        description="Multidisciplinary project delivery from agriculture and manufacturing to logistics, ICT, energy, and hospitality."
        maxTitleWidthClass="max-w-[16ch]"
        backgroundImage="/images/tangison_logistics_1797161803087.jpg"
        backgroundAlt="Regional freight terminal and distribution hub managed across Namibia"
        action={
          <HeroEnquiryButton
            label="Start assessment"
            sector="End-to-End Project Management"
            tone="light"
          />
        }
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Industries & Delivery"
        currentPath="/project-management"
      />

      <section className="section-pad">
        <div className="wrap space-y-20">
          <SectorSlider />

          <div className="space-y-8 pt-6 border-t border-[var(--border)]">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div className="space-y-1.5">
                <p className="text-ui-sm font-semibold text-[var(--accent)]">
                  Masonry Archive
                </p>
                <h2 className="text-heading font-semibold text-[var(--ink)]">
                  All eight delivery sectors.
                </h2>
              </div>
              <p className="text-ui-sm text-[var(--ink-muted)] max-w-[44ch]">
                Each sector aligns regulated statutory specialists with unified client-side governance.
              </p>
            </div>

            <SectorMasonry />
          </div>
        </div>
      </section>

      <div id="delivery-sequence" className="scroll-mt-20">
        <DeliverySequence />
      </div>

      <section className="relative overflow-hidden section-pad bg-[var(--surface-dark)] text-[var(--on-dark)]">
        <img
          src="/images/tangison_construction_1797161801653.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-25"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--surface-dark)]/92 via-[var(--surface-dark)]/76 to-[var(--surface-dark)]/86"
        />

        <ScrollCraftBand variant="rule" className="relative z-10 wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <h2 className="lg:col-span-5 text-heading font-semibold text-[var(--on-dark)] max-w-[18ch]">
              Independent representation, specialist partners.
            </h2>
            <p className="lg:col-span-7 text-body text-[var(--on-dark-muted)] max-w-[58ch]">
              Tuppaman does not replace reserved statutory practices in engineering, architecture, or quantity surveying. Instead, we coordinate qualified technical partners and contractors around your business outcome under transparent scope agreements.
            </p>
          </div>
        </ScrollCraftBand>
      </section>

      <ClosingSection />
    </>
  );
}
