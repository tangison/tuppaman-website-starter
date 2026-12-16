import { HeroVideo } from "@/components/HeroVideo";
import { HeroParallax } from "@/components/HeroParallax";
import { CapabilityLedger } from "@/components/CapabilityLedger";
import { SectorExplorer } from "@/components/SectorExplorer";
import { DeliverySequence } from "@/components/DeliverySequence";
import { AllianceSplitBand } from "@/components/AllianceSplitBand";
import { HeroEnquiryButton } from "@/components/HeroEnquiryButton";

export default function HomePage() {
  return (
    <>
      <HeroParallax>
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

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--surface-dark)]/76 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[var(--surface-dark)]/92 via-[var(--surface-dark)]/52 to-transparent"
        />

        <div
          style={{
            transform: "translate3d(0, calc(var(--hero-p) * -32px), 0)",
          }}
          className="relative z-10 wrap pt-28 pb-14 sm:pb-18 space-y-5 will-change-transform scroll-craft-layer"
        >
          <h1 className="font-display font-bold text-hero text-[var(--on-dark)] max-w-[19ch]">
            From concept to completion. Managed with precision.
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <p className="text-body text-[var(--on-dark)]/85 max-w-[42ch]">
              AI-first independent Namibian project delivery. Sister company of Tangison Technologies.
            </p>

            <HeroEnquiryButton
              label="Start a project"
              sector="End-to-End Project Management"
              tone="light"
            />
          </div>
        </div>

        <div
          aria-hidden="true"
          style={{
            transform: "translate3d(0, calc(var(--hero-p) * -54px), 0)",
          }}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-2 bg-[var(--bg)] border-t border-[var(--accent)] will-change-transform scroll-craft-layer"
        />
      </HeroParallax>

      <section className="section-pad">
        <div className="wrap">
          <CapabilityLedger />
        </div>
      </section>

      <SectorExplorer />

      <DeliverySequence />

      <AllianceSplitBand />
    </>
  );
}
