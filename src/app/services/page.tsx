import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";
import { ENTRY_PACKAGES } from "@/data/tuppaman";
import { SubpageHero } from "@/components/SubpageHero";
import { CapabilityCarousel } from "@/components/CapabilityCarousel";
import { ScrollCraftVideo } from "@/components/ScrollCraftVideo";
import { ScrollCraftBand } from "@/components/ScrollCraftBand";
import { HeroEnquiryButton } from "@/components/HeroEnquiryButton";
import { DeliverySequence } from "@/components/DeliverySequence";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AnswerFirstFaq } from "@/components/AnswerFirstFaq";
import { ClosingSection } from "@/components/ClosingSection";

export const metadata: Metadata = {
  title: "Services & Packages",
  description:
    "Seven AI-assisted project management capabilities and structured starting packages from concept development to operational handover across Namibia.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <>
      <SubpageHero
        title="One discipline. Seven capabilities."
        description="AI-first project management and independent representation from feasibility and procurement through commissioning."
        maxTitleWidthClass="max-w-[16ch]"
        backgroundImage="/images/tangison_construction_1797161801653.jpg"
        backgroundAlt="Commercial structural construction development overseen by independent project management"
        action={
          <HeroEnquiryButton
            label="Discuss scope"
            sector="End-to-End Project Management"
            tone="light"
          />
        }
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Services & Packages"
        currentPath="/services"
      />

      <section className="section-pad">
        <div className="wrap">
          <CapabilityCarousel />
        </div>
      </section>

      <section id="packages" className="scroll-mt-24 section-pad bg-[var(--surface)]/60 border-t border-[var(--border)]">
        <div className="wrap space-y-12">
          <ScrollCraftBand className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-2">
              <h2 className="text-heading font-semibold text-[var(--ink)]">
                Structured starting packages.
              </h2>
              <p className="text-body text-[var(--ink-muted)] max-w-[52ch]">
                Start with a fixed-scope planning or oversight appointment before committing to a full lifecycle contract.
              </p>
            </div>
            <p className="lg:col-span-5 text-ui-sm text-[var(--ink-muted)]">
              Starting price guides reflect scope testing benchmarks and are formally quoted around project complexity, travel, and duration prior to appointment.
            </p>
          </ScrollCraftBand>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {ENTRY_PACKAGES.map((pkg) => (
              <ScrollCraftBand
                key={pkg.id}
                variant="rule"
                className="flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <h3 className="text-heading font-semibold text-[var(--ink)]">
                    {pkg.name}
                  </h3>
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <p className="font-display text-body font-semibold text-[var(--accent)] tabular">
                      {pkg.feeGuide}
                    </p>
                    <span aria-hidden="true" className="text-[var(--ink-muted)]">·</span>
                    <p className="text-ui-sm text-[var(--ink-muted)]">
                      {pkg.timeline}
                    </p>
                  </div>
                  <p className="text-ui-sm text-[var(--ink-muted)]">
                    {pkg.idealFor}
                  </p>

                  <ul className="space-y-2 pt-4 border-t border-[var(--border)] text-ui-sm text-[var(--ink)]">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-baseline gap-2">
                        <span className="text-[var(--accent)] font-semibold" aria-hidden="true">
                          /
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <HeroEnquiryButton
                    label={`Book ${pkg.name}`}
                    sector="Project Planning & Feasibility Coordination"
                  />
                </div>
              </ScrollCraftBand>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[var(--surface-dark)] text-[var(--on-dark)] section-pad">
        <img
          src="/images/tangison_logistics_1797161803087.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[var(--surface-dark)]/92 via-[var(--surface-dark)]/80 to-[var(--surface-dark)]/88"
        />

        <div className="relative z-10 wrap divide-y divide-[var(--border-dark)]">
          <article
            id="scoping"
            className="scroll-mt-24 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
          >
            <div className="lg:col-span-6">
              <ScrollCraftBand className="space-y-5">
                <h2 className="text-heading font-semibold text-[var(--on-dark)]">
                  Practical execution on site.
                </h2>
                <p className="text-body text-[var(--on-dark-muted)] max-w-[46ch]">
                  From inland depots and commercial buildings to port corridors across Namibia, we synchronize construction, equipment, and utilities.
                </p>
                <div>
                  <Link
                    href="/project-management"
                    className="inline-flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--accent-on-dark)] underline decoration-[var(--accent-on-dark)]/40 underline-offset-4 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                  >
                    <span>Eight Namibian industries</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </Link>
                </div>
              </ScrollCraftBand>
            </div>

            <ScrollCraftVideo
              src="/videos/construction-site.mp4"
              poster="/images/tangison_construction_1797161801653.jpg"
              alt="Aerial construction site showing structural steel framing and operating tower cranes"
              className="lg:col-span-6 aspect-[16/9]"
            />
          </article>

          <div className="pt-12 grid grid-cols-1 lg:grid-cols-2 gap-12">
            <ScrollCraftBand
              id="agribusiness"
              className="scroll-mt-24 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <h2 className="text-heading font-semibold text-[var(--on-dark)]">
                  Beyond practical completion.
                </h2>
                <p className="text-body text-[var(--on-dark-muted)]">
                  A finished building is unusable if cold-chain equipment, shelving, fibre connectivity, occupancy certificates, or operational workflows are incomplete. Our mandate runs until your operation is activated.
                </p>

                <details className="group border-t border-[var(--border-dark)] pt-4">
                  <summary className="flex items-center justify-between gap-4 text-ui-sm font-semibold text-[var(--on-dark)] cursor-pointer list-none">
                    <span>Scope boundaries confirmed up front</span>
                    <Plus
                      className="w-4 h-4 shrink-0 transition-[transform] duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pt-3 text-body text-[var(--on-dark-muted)]">
                    Regulated engineering design, quantity surveying valuations, architectural certification, and licensed construction works stay with qualified specialist partners coordinated by Tuppaman.
                  </p>
                </details>
              </div>

              <div className="pt-2">
                <HeroEnquiryButton
                  label="Discuss operational readiness"
                  sector="Operational Readiness & Handover"
                  tone="light"
                />
              </div>
            </ScrollCraftBand>

            <ScrollCraftBand
              id="technology"
              variant="rule"
              className="scroll-mt-24 flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <h2 className="text-heading font-semibold text-[var(--on-dark)]">
                  AI visibility &amp; ICT integration.
                </h2>
                <p className="text-body text-[var(--on-dark-muted)]">
                  Every mandate combines AI-assisted critical-path forecasting, structured budget tracking, decision logs, and coordinated enterprise ICT deployment so systems are live on day one.
                </p>
              </div>

              <div className="pt-2">
                <Link
                  href="/client-portal"
                  className="inline-flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--accent-on-dark)] underline decoration-[var(--accent-on-dark)]/40 underline-offset-4 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                >
                  <span>Client Portal (Coming soon)</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </ScrollCraftBand>
          </div>
        </div>
      </section>

      <DeliverySequence />

      <AnswerFirstFaq />

      <ClosingSection />
    </>
  );
}
