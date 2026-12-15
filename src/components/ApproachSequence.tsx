"use client";

import { useEffect, useRef, useState } from "react";
import { APPROACH_PRINCIPLES } from "@/data/tuppaman";
import { subscribeScroll } from "@/lib/scrollBus";

export function ApproachSequence() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCount, setActiveCount] = useState(1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setActiveCount(APPROACH_PRINCIPLES.length);
      el.style.setProperty("--seq-p", "1");
      return;
    }

    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const raw = (vh * 0.78 - rect.top) / Math.max(rect.height * 0.65, 1);
      const progress = Math.min(Math.max(raw, 0), 1);
      el.style.setProperty("--seq-p", progress.toFixed(4));
      const nextCount = Math.max(
        1,
        Math.min(
          APPROACH_PRINCIPLES.length,
          Math.ceil(progress * APPROACH_PRINCIPLES.length)
        )
      );
      setActiveCount((prev) => (prev === nextCount ? prev : nextCount));
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ "--seq-p": 0.34 } as React.CSSProperties}
      className="section-pad border-t border-[var(--border)] bg-[var(--surface)]/55"
    >
      <div className="wrap space-y-12">
        <div className="space-y-6">
          <h2 className="text-heading font-semibold text-[var(--ink)] max-w-[20ch]">
            How we approach a mandate.
          </h2>
          <div
            aria-hidden="true"
            className="h-px w-full bg-[var(--border)] overflow-hidden"
          >
            <div
              style={{ transform: "scaleX(var(--seq-p))" }}
              className="h-full w-full origin-left bg-[var(--accent)] scroll-craft-layer"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {APPROACH_PRINCIPLES.map((principle, idx) => {
            const reached = idx < activeCount;
            return (
              <article
                key={principle.title}
                className={`pt-6 border-t space-y-3 transition-[opacity,border-color] duration-300 ease-[var(--ease-out-expo)] ${
                  reached
                    ? "opacity-100 border-[var(--accent)]"
                    : "opacity-55 border-[var(--ink)]/20"
                }`}
              >
                <h3 className="font-display text-body font-semibold text-[var(--ink)]">
                  {principle.title}
                </h3>
                <p className="text-body text-[var(--ink-muted)] max-w-[38ch]">
                  {principle.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
