"use client";

import React, { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SECTORS } from "@/data/tuppaman";
import { HeroEnquiryButton } from "@/components/HeroEnquiryButton";

export function SectorSlider() {
  const [index, setIndex] = useState(0);
  const startX = useRef<number | null>(null);
  const total = SECTORS.length;
  const active = SECTORS[index];

  function prev() {
    setIndex((p) => (p - 1 + total) % total);
  }

  function next() {
    setIndex((p) => (p + 1) % total);
  }

  function handlePointerDown(e: React.PointerEvent<HTMLDivElement>) {
    startX.current = e.clientX;
  }

  function handlePointerUp(e: React.PointerEvent<HTMLDivElement>) {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    startX.current = null;
    if (dx > 48) prev();
    else if (dx < -48) next();
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Namibian industry delivery showcase slider"
      className="space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-ui-sm font-semibold text-[var(--accent)] tabular">
            0{index + 1} / 0{total} · {active.tier}
          </p>
          <h2 className="text-heading font-semibold text-[var(--ink)]">
            Interactive sector slider.
          </h2>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous industry"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-[background-color,color] duration-200 hover:bg-[var(--ink)] hover:text-[var(--on-dark)] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next industry"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink)] transition-[background-color,color] duration-200 hover:bg-[var(--ink)] hover:text-[var(--on-dark)] cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        className="relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--surface-dark)] touch-pan-y select-none"
      >
        <div
          style={{ transform: `translate3d(-${index * 100}%, 0, 0)` }}
          className="flex transition-[transform] duration-500 ease-[var(--ease-out-expo)]"
        >
          {SECTORS.map((sector) => (
            <div
              key={sector.id}
              className="relative w-full shrink-0 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9]"
            >
              <img
                src={sector.image}
                alt={sector.alt}
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--surface-dark)]/92 via-[var(--surface-dark)]/35 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-2 max-w-[54ch]">
                  <p className="text-ui-sm font-semibold text-[var(--accent-on-dark)]">
                    {sector.tier}
                  </p>
                  <h3 className="font-display text-heading font-semibold text-[var(--on-dark)]">
                    {sector.name}
                  </h3>
                  <p className="text-ui-sm sm:text-body text-[var(--on-dark)]/85">
                    {sector.deliverable}
                  </p>
                </div>

                <HeroEnquiryButton
                  label="Discuss sector"
                  sector={sector.name}
                  tone="light"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
        {SECTORS.map((sec, idx) => {
          const activeSlide = idx === index;
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => setIndex(idx)}
              className={`text-left rounded-[var(--radius-sm)] border px-3 py-2.5 text-ui-sm font-medium transition-[background-color,color,border-color] duration-150 cursor-pointer ${
                activeSlide
                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--on-dark)]"
                  : "border-[var(--border)] bg-[var(--surface-elevated)] text-[var(--ink-muted)] hover:text-[var(--ink)] hover:border-[var(--ink)]/50"
              }`}
            >
              <span
                className={`block text-[12px] font-semibold tabular mb-0.5 ${
                  activeSlide ? "text-[var(--accent-on-dark)]" : "text-[var(--accent)]"
                }`}
              >
                0{idx + 1}
              </span>
              <span
                className={`block truncate font-semibold ${
                  activeSlide ? "text-[var(--on-dark)]" : "text-[var(--ink)]"
                }`}
              >
                {sec.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
