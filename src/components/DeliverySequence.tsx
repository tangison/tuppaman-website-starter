"use client";

import { useEffect, useRef, useState } from "react";
import { DELIVERY_SEQUENCE } from "@/data/tuppaman";
import { subscribeScroll } from "@/lib/scrollBus";

interface DeliverySequenceProps {
  heading?: string;
  subcopy?: string;
}

export function DeliverySequence({
  heading = "Seven stages. Concept to operation.",
  subcopy = "Approved scope gates and weekly executive decision packs.",
}: DeliverySequenceProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeCount, setActiveCount] = useState(1);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setActiveCount(DELIVERY_SEQUENCE.length);
      return;
    }

    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const raw = (vh * 0.75 - rect.top) / Math.max(rect.height * 0.7, 1);
      const progress = Math.min(Math.max(raw, 0), 1);
      el.style.setProperty("--seq-p", progress.toFixed(4));
      const count = Math.max(
        1,
        Math.min(
          DELIVERY_SEQUENCE.length,
          Math.ceil(progress * DELIVERY_SEQUENCE.length)
        )
      );
      setActiveCount((prev) => (prev === count ? prev : count));
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      style={{ "--seq-p": 0.14 } as React.CSSProperties}
      className="bg-[var(--surface-dark)] text-[var(--on-dark)] section-pad"
    >
      <div className="wrap space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <h2 className="lg:col-span-7 text-heading font-semibold text-[var(--on-dark)] max-w-[20ch]">
            {heading}
          </h2>
          <p className="lg:col-span-5 text-body text-[var(--on-dark-muted)] max-w-[44ch]">
            {subcopy}
          </p>
        </div>

        <div
          aria-hidden="true"
          className="h-0.5 w-full bg-[var(--border-dark)] relative overflow-hidden"
        >
          <div
            style={{ transform: "scaleX(var(--seq-p))" }}
            className="h-full w-full origin-left bg-[var(--accent-on-dark)]"
          />
        </div>

        <ol className="divide-y divide-[var(--border-dark)] border-t border-b border-[var(--border-dark)]">
          {DELIVERY_SEQUENCE.map((stage, idx) => {
            const reached = idx < activeCount;
            return (
              <li
                key={stage.step}
                className={`py-5 md:py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline transition-[opacity] duration-300 ease-[var(--ease-out-expo)] ${
                  reached ? "opacity-100" : "opacity-50"
                }`}
              >
                <div className="md:col-span-3 flex items-baseline gap-4">
                  <span
                    className={`text-ui-sm font-semibold tabular transition-[color] duration-300 ${
                      reached ? "text-[var(--accent-on-dark)]" : "text-[var(--on-dark-muted)]"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <h3 className="font-display text-body font-semibold text-[var(--on-dark)]">
                    {stage.title}
                  </h3>
                </div>

                <p className="md:col-span-5 text-body text-[var(--on-dark-muted)] max-w-[48ch]">
                  {stage.description}
                </p>

                <div className="md:col-span-4 md:text-right">
                  <span className="text-ui-sm text-[var(--on-dark-muted)]/80">
                    Client receives:{" "}
                  </span>
                  <span
                    className={`text-ui-sm font-semibold transition-[color] duration-300 ${
                      reached ? "text-[var(--accent-on-dark)]" : "text-[var(--on-dark)]"
                    }`}
                  >
                    {stage.clientReceives}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
