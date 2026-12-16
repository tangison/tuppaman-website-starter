import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PLANNING_OBJECTIVES } from "@/data/tuppaman";
import { HeroVideo } from "@/components/HeroVideo";
import { HeroParallax } from "@/components/HeroParallax";
import { ScrollCraftBand } from "@/components/ScrollCraftBand";
import { CapabilityLedger } from "@/components/CapabilityLedger";
import { SectorExplorer } from "@/components/SectorExplorer";
import { DeliverySequence } from "@/components/DeliverySequence";
import { PortalPreviewStrip } from "@/components/PortalPreviewStrip";
import { AllianceSplitBand } from "@/components/AllianceSplitBand";
import { HeroEnquiryButton } from "@/components/HeroEnquiryButton";
import { ClosingSection } from "@/components/ClosingSection";

export default function HomePage() {
  return (
    <>
      <HeroParallax>
        {/* Plane 1: Background film reel */}
        <div
          aria-hidden="true"
          style={{
            transform:
              "scale(1.06) translate3d(0, calc(var(--hero-p) * 56px), 0)",
          }}
          className="absolute inset-0 will-change-transform scroll-craft-layer"
        >
          <HeroVideo
            src="/videos/hero-bg.mp4"
            poster="/images/hero-poster.jpg"
            alt="Project managers reviewing blueprints overlooking active construction and structural cranes"
          />
        </div>

        {/* Plane 2: Midground architectural datum grid */}
        <div
          aria-hidden="true"
          style={{
            transform: "translate3d(0, calc(var(--hero-p) * -18px), 0)",
          }}
          className="pointer-events-none absolute inset-0 opacity-20 will-change-transform scroll-craft-layer"
        >
          <div className="wrap h-full border-x border-[var(--on-dark)]/15 grid grid-cols-3">
            <div className="border-r border-[var(--on-dark)]/10 h-full" />
            <div className="border-r border-[var(--on-dark)]/10 h-full" />
            <div className="h-full" />
          </div>
        </div>

        {/* Scrim localized strictly behind top nav and bottom copy */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--surface-dark)]/76 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[var(--surface-dark)]/92 via-[var(--surface-dark)]/52 to-transparent"
        />

        {/* Plane 3: Subject typography & primary action */}
        <div
          style={{
            transform: "translate3d(0, calc(var(--hero-p) * -32px), 0)",
          }}
          className="relative z-10 wrap pt-28 pb-14 sm:pb-18 space-y-5 will-change-transform scroll-craft-layer"
        >
          <p className="text-ui-sm font-semibold text-[var(--accent-on-dark)]">
            A sister company of Tangison Technologies CC
          </p>

          <h1 className="font-display font-bold text-hero text-[var(--on-dark)] max-w-[21ch]">
            From concept to completion. Managed with precision.
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="text-body text-[var(--on-dark)]/85 max-w-[44ch]">
              AI-first independent Namibian project management and delivery. Where instinct meets precision.
            </p>

            <HeroEnquiryButton
              label="Start a project"
              sector="End-to-End Project Management"
              tone="light"
            />
          </div>
        </div>

        {/* Plane 4: Foreground horizon baseline sill */}
        <div
          aria-hidden="true"
          style={{
            transform: "translate3d(0, calc(var(--hero-p) * -54px), 0)",
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2 bg-[var(--bg)] border-t border-[var(--accent)] will-change-transform scroll-craft-layer"
        />
      </HeroParallax>

      <section className="section-pad">
        <div className="wrap space-y-16">
          <ScrollCraftBand
            variant="rule"
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          >
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-heading font-semibold text-[var(--ink)] max-w-[20ch]">
                We manage the project. You manage your business.
              </h2>
              <p className="text-body text-[var(--ink-muted)] max-w-[46ch]">
                AI-assisted schedule forecasting, conflict-free governance, and zero undisclosed commissions across Namibia until day one of operation.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-6">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/35 underline-offset-4 transition-[color] duration-200 hover:text-[var(--ink)]"
                >
                  <span>Company profile</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </Link>
                <a
                  href="https://tangison.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ui-sm font-medium text-[var(--ink-muted)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--ink)]"
                >
                  <span>Tangison Technologies</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 border-t border-[var(--border)] pt-5 space-y-4">
              <p className="text-ui-sm font-semibold text-[var(--accent)]">
                What we coordinate
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-body text-[var(--ink)]">
                {PLANNING_OBJECTIVES.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="text-[var(--accent)] font-semibold" aria-hidden="true">
                      /
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollCraftBand>

          <CapabilityLedger />
        </div>
      </section>

      <SectorExplorer />

      <DeliverySequence />

      <PortalPreviewStrip />

      <AllianceSplitBand />

      <ClosingSection />
    </>
  );
}
