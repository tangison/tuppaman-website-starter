"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SERVICE_LINES } from "@/data/tuppaman";
import { HeroEnquiryButton } from "@/components/HeroEnquiryButton";

export function CapabilityCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);

  const count = SERVICE_LINES.length;
  const active = SERVICE_LINES[activeIndex];

  function prevSlide() {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }

  function nextSlide() {
    setActiveIndex((prev) => (prev + 1) % count);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    pointerStartX.current = e.clientX;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (dx > 48) prevSlide();
    else if (dx < -48) nextSlide();
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Seven core project management capabilities"
      onKeyDown={handleKeyDown}
      className="space-y-8"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div className="space-y-1.5">
          <p className="text-ui-sm font-semibold text-[var(--accent)] tabular">
            {active.step} / 0{count}
          </p>
          <h2 className="text-heading font-semibold text-[var(--ink)]">
            Interactive capability carousel.
          </h2>
        </div>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous capability"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-[background-color,color,border-color] duration-200 hover:bg-[var(--ink)] hover:text-[var(--on-dark)] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next capability"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-[background-color,color,border-color] duration-200 hover:bg-[var(--ink)] hover:text-[var(--on-dark)] cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        role="tablist"
        aria-label="Select capability stage"
        className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5"
      >
        {SERVICE_LINES.map((service, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={service.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              onClick={() => setActiveIndex(idx)}
              className={`text-left rounded-[var(--radius-sm)] border p-3 transition-[background-color,color,border-color] duration-200 cursor-pointer flex flex-col justify-between gap-1.5 ${
                isCurrent
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--on-dark)]"
                  : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] hover:border-[var(--ink)]/50"
              }`}
            >
              <span
                className={`text-ui-sm font-semibold tabular ${
                  isCurrent ? "text-[var(--accent-on-dark)]" : "text-[var(--accent)]"
                }`}
              >
                {service.step}
              </span>
              <span className="text-ui-sm font-semibold leading-snug line-clamp-2">
                {service.title}
              </span>
            </button>
          );
        })}
      </div>

      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-elevated)] touch-pan-y select-none"
      >
        <div
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
          className="flex transition-[transform] duration-500 ease-[var(--ease-out-expo)]"
        >
          {SERVICE_LINES.map((service) => (
            <article
              key={service.id}
              id={service.id}
              className="w-full shrink-0 p-7 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-5 space-y-3">
                <span className="text-ui-sm font-semibold tabular text-[var(--accent)]">
                  {service.step} · {service.purpose}
                </span>
                <h3 className="font-display text-subhero font-bold text-[var(--ink)] max-w-[16ch]">
                  {service.title}
                </h3>
                <p className="text-ui-sm text-[var(--ink-muted)] pt-2">
                  <span className="font-semibold text-[var(--ink)]">Outcome: </span>
                  {service.outcome}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-[var(--border)] lg:pl-10">
                <p className="text-body text-[var(--ink-muted)] max-w-[52ch]">
                  {service.description}
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-4 border-t border-[var(--border)] text-ui-sm text-[var(--ink)]">
                  {service.includes.map((inc) => (
                    <li key={inc} className="flex items-baseline gap-2">
                      <span className="text-[var(--accent)] font-semibold" aria-hidden="true">
                        /
                      </span>
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <HeroEnquiryButton label={`Enquire: ${service.title}`} sector={service.title} />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
