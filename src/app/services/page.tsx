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
        description="AI-first project representation from feasibility and procurement through operational handover."
        maxTitleWidthClass="max-w-[16ch]"
        backgroundImage="/images/tangison_construction_1797161801653.jpg"
        backgroundAlt="Commercial structural construction development overseen by independent project management"
        action={
          <HeroEnquiryButton
            label="Discuss scope"
            sector="End-to-End Project Management"
            tone="accent"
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
            <h2 className="lg:col-span-6 text-heading font-semibold text-[var(--ink)]">
              Starting packages.
            </h2>
            <p className="lg:col-span-6 text-ui-sm text-[var(--ink-muted)] max-w-[48ch]">
              Fixed-scope entry benchmarks prior to full lifecycle commitment, quoted around scope and location.
            </p>
          </ScrollCraftBand>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {ENTRY_PACKAGES.map((pkg, idx) => {
              const isFeatured = idx === 1;
              return (
                <ScrollCraftBand
                  key={pkg.id}
                  className={`flex flex-col justify-between space-y-6 rounded-[var(--radius-md)] border p-6 sm:p-7 ${
                    isFeatured
                      ? "bg-[var(--surface-tint)] border-[var(--accent-border)]"
                      : "bg-[var(--surface-elevated)] border-[var(--border)]"
                  }`}
                >
                  <div className="space-y-4">
                    {isFeatured && (
                      <p className="text-ui-sm font-semibold text-[var(--accent)]">
                        Most common starting scope
                      </p>
                    )}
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
                      tone={isFeatured ? "accent" : "dark"}
                    />
                  </div>
                </ScrollCraftBand>
              );
            })}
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
              <ScrollCraftBand className="space-y-4">
                <h2 className="text-heading font-semibold text-[var(--on-dark)]">
                  Execution on site.
                </h2>
                <p className="text-body text-[var(--on-dark-muted)] max-w-[44ch]">
                  Construction, equipment, and utilities coordinated nationwide across depots, plants, and ports.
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
                  Delivery runs until cold-chain plant, racking, fibre, occupancy permits, and daily workflows operate.
                </p>

                <details className="group border-t border-[var(--border-dark)] pt-4">
                  <summary className="flex items-center justify-between gap-4 text-ui-sm font-semibold text-[var(--on-dark)] cursor-pointer list-none">
                    <span>Statutory scope boundaries</span>
                    <Plus
                      className="w-4 h-4 shrink-0 transition-[transform] duration-200 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pt-3 text-ui-sm text-[var(--on-dark-muted)]">
                    Reserved engineering, quantity surveying, architectural sign-offs, and licensed works remain with qualified specialists coordinated by Tuppaman.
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
                  AI controls &amp; ICT.
                </h2>
                <p className="text-body text-[var(--on-dark-muted)]">
                  Predictive critical-path forecasting, budget variance tracking, decision logs, and live enterprise ICT on day one.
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
