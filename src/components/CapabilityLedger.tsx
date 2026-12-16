"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { SERVICE_LINES } from "@/data/tuppaman";
import { subscribeScroll } from "@/lib/scrollBus";

export function CapabilityLedger() {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [reachedCount, setReachedCount] = useState(SERVICE_LINES.length);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setReachedCount(SERVICE_LINES.length);
      el.style.setProperty("--ledger-p", "1");
      return;
    }

    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const raw = (vh * 0.85 - rect.top) / Math.max(rect.height * 0.65, 1);
      const progress = Math.min(Math.max(raw, 0), 1);
      el.style.setProperty("--ledger-p", progress.toFixed(4));

      const count = Math.max(
        2,
        Math.min(
          SERVICE_LINES.length,
          Math.ceil(progress * SERVICE_LINES.length)
        )
      );
      setReachedCount((prev) => (prev === count ? prev : count));
    });
  }, []);

  const activeIndex = hoveredIdx;
  const activeService =
    activeIndex !== null ? SERVICE_LINES[activeIndex] : null;

  return (
    <div
      ref={sectionRef}
      style={{ "--ledger-p": 1 } as React.CSSProperties}
      className="pt-10 border-t border-[var(--border)] grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start"
    >
      <div className="lg:col-span-4 space-y-4">
        <h2 className="text-heading font-semibold text-[var(--ink)] max-w-[16ch]">
          Seven core capabilities.
        </h2>
        <p
          className={`text-body max-w-[34ch] min-h-[3.2rem] transition-[color] duration-200 ${
            activeService ? "text-[var(--accent)] font-medium" : "text-[var(--ink-muted)]"
          }`}
        >
          {activeService
            ? activeService.outcome
            : "AI-first controls from feasibility to handover."}
        </p>
        <div className="pt-1">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/40 underline-offset-4 transition-[color] duration-200 hover:text-[var(--accent-hover)] whitespace-nowrap"
          >
            <span>Services &amp; packages</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>
      </div>

      <div
        className="lg:col-span-8 border-y border-[var(--border)] divide-y divide-[var(--border)] overflow-hidden"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {SERVICE_LINES.map((service, idx) => {
          const isReached = idx < reachedCount;
          const isFocused = activeIndex === idx;
          return (
            <Link
              key={service.id}
              href={`/services#${service.id}`}
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onBlur={() => setHoveredIdx(null)}
              style={{
                opacity: isReached ? 1 : 0.48,
                transform: isFocused ? "translate3d(4px, 0, 0)" : "translate3d(0, 0, 0)",
              }}
              className="group py-4 px-3 grid grid-cols-12 gap-4 items-baseline transition-[opacity,transform,background-color] duration-250 ease-[var(--ease-out-expo)] hover:bg-[var(--accent-soft)]"
            >
              <span className="col-span-2 sm:col-span-1 text-ui-sm font-semibold tabular text-[var(--accent)]">
                {service.step}
              </span>
              <h3 className="col-span-10 sm:col-span-5 font-display text-body font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-[color] duration-150">
                {service.title}
              </h3>
              <p className="col-span-10 col-start-3 sm:col-span-5 sm:col-start-auto text-ui-sm text-[var(--ink-muted)] group-hover:text-[var(--ink)] transition-[color] duration-150">
                {service.purpose}
              </p>
              <div className="hidden sm:flex sm:col-span-1 justify-end">
                <ArrowUpRight
                  className="w-4 h-4 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
