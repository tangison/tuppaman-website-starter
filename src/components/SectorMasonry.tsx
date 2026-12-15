import { Plus } from "lucide-react";
import { SECTORS } from "@/data/tuppaman";
import { ScrollCraftImage, type ScrollImageMode } from "@/components/ScrollCraftImage";
import { HeroEnquiryButton } from "@/components/HeroEnquiryButton";

const ASPECT_CLASSES = [
  "aspect-[4/3]",
  "aspect-[4/5]",
  "aspect-[16/10]",
  "aspect-[3/4]",
  "aspect-[16/9]",
  "aspect-[4/5]",
  "aspect-[4/3]",
  "aspect-[16/10]",
] as const;

const SCROLL_MODES: ScrollImageMode[] = [
  "reveal",
  "pan",
  "parallax",
  "aperture",
  "reveal",
  "pan",
  "aperture",
  "parallax",
];

export function SectorMasonry() {
  return (
    <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
      {SECTORS.map((sector, idx) => (
        <article
          key={sector.id}
          id={sector.id}
          className="break-inside-avoid scroll-mt-24 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] overflow-hidden"
        >
          <ScrollCraftImage
            src={sector.image}
            alt={sector.alt}
            title={sector.name}
            loading={idx < 3 ? "eager" : "lazy"}
            mode={SCROLL_MODES[idx % SCROLL_MODES.length]}
            className={`${ASPECT_CLASSES[idx % ASPECT_CLASSES.length]} w-full rounded-none border-0 border-b border-[var(--border)]`}
          />

          <div className="p-6 space-y-5">
            <div className="space-y-1.5">
              <p className="text-ui-sm font-semibold text-[var(--accent)]">
                {sector.tier}
              </p>
              <h3 className="font-display text-heading font-semibold text-[var(--ink)]">
                {sector.name}
              </h3>
              <p className="text-body text-[var(--ink-muted)] pt-1">
                {sector.manage}
              </p>
            </div>

            <div className="space-y-1 pt-3 border-t border-[var(--border)]">
              <p className="text-ui-sm font-semibold text-[var(--ink)]">
                What you receive
              </p>
              <p className="text-ui-sm text-[var(--ink-muted)]">
                {sector.deliverable}
              </p>
            </div>

            <details className="group border-t border-[var(--border)] pt-3">
              <summary className="flex items-center justify-between gap-4 text-ui-sm font-semibold text-[var(--ink)] cursor-pointer list-none">
                <span>Regulated &amp; partner interfaces</span>
                <Plus
                  className="w-4 h-4 shrink-0 transition-[transform] duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pt-2.5 text-ui-sm text-[var(--ink-muted)]">
                {sector.scopeToConfirm}
              </p>
            </details>

            <div className="pt-1">
              <HeroEnquiryButton label="Discuss industry" sector={sector.name} />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
