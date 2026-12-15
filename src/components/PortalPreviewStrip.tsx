"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { subscribeScroll } from "@/lib/scrollBus";

const PORTAL_MODULES = [
  { label: "Approved Budget", note: "Live spend vs baseline" },
  { label: "Programme Gates", note: "Stage-by-stage schedule" },
  { label: "Site Records", note: "Timestamped inspection logs" },
  { label: "Approvals & Close", note: "Signed variations & archive" },
] as const;

export function PortalPreviewStrip() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.style.setProperty("--portal-p", "1");
      return;
    }

    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const raw = (vh * 0.9 - rect.top) / Math.max(vh * 0.52, 1);
      const progress = Math.min(Math.max(raw, 0), 1);
      el.style.setProperty("--portal-p", progress.toFixed(4));
    });
  }, []);

  return (
    <section
      ref={ref}
      style={{ "--portal-p": 1 } as React.CSSProperties}
      className="section-pad border-t border-[var(--border)] bg-[var(--bg)] overflow-hidden"
    >
      <div className="wrap space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              Client Portal. Coming soon.
            </h2>
            <p className="text-body text-[var(--ink-muted)] max-w-[44ch]">
              Live project visibility for budgets, timelines, site logs, and approvals is opening soon. Weekly structured reporting is active now.
            </p>
          </div>

          <Link
            href="/client-portal"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-6 py-3 text-ui-sm font-semibold text-[var(--surface-elevated)] transition-[background-color] duration-200 hover:bg-[var(--ink)] whitespace-nowrap shrink-0 self-start md:self-auto"
          >
            <span>Client Portal</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        <div className="h-px w-full bg-[var(--border)] overflow-hidden" aria-hidden="true">
          <div
            style={{ transform: "scaleX(var(--portal-p))" }}
            className="h-full w-full origin-left bg-[var(--accent)] scroll-craft-layer"
          />
        </div>

        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-b border-[var(--border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
          {PORTAL_MODULES.map((mod, idx) => (
            <li
              key={mod.label}
              style={{
                opacity: `calc(0.4 + var(--portal-p) * 0.6)`,
                transform: `translate3d(calc((1 - var(--portal-p)) * ${(idx + 1) * 8}px), 0, 0)`,
              }}
              className="py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0 space-y-1 scroll-craft-layer"
            >
              <p className="font-display text-body font-semibold text-[var(--ink)]">
                {mod.label}
              </p>
              <p className="text-ui-sm text-[var(--ink-muted)]">{mod.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
