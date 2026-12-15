"use client";

import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { SECTORS } from "@/data/tuppaman";
import { subscribeScroll } from "@/lib/scrollBus";
import { SectorImage } from "@/components/SectorImage";
import { useEnquiry } from "@/components/EnquiryProvider";

export function SectorExplorer() {
  const runwayRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDesktopSticky, setIsDesktopSticky] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showBoundary, setShowBoundary] = useState(false);
  const { openEnquiry } = useEnquiry();

  const activeSector = SECTORS[activeIndex];

  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqDesktop = window.matchMedia("(min-width: 1024px)");

    const syncModes = () => {
      setReducedMotion(mqMotion.matches);
      setIsDesktopSticky(mqDesktop.matches && !mqMotion.matches);
    };

    syncModes();
    mqMotion.addEventListener("change", syncModes);
    mqDesktop.addEventListener("change", syncModes);
    return () => {
      mqMotion.removeEventListener("change", syncModes);
      mqDesktop.removeEventListener("change", syncModes);
    };
  }, []);

  useEffect(() => {
    const runway = runwayRef.current;
    if (!runway || !isDesktopSticky) return;

    return subscribeScroll(() => {
      const rect = runway.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const scrollable = Math.max(rect.height - vh, 1);
      const raw = Math.min(Math.max(-rect.top / scrollable, 0), 1);

      setScrollProgress(raw);
      const idx = Math.min(
        SECTORS.length - 1,
        Math.floor(raw * SECTORS.length * 0.9999)
      );
      setActiveIndex((prev) => (prev === idx ? prev : idx));
    });
  }, [isDesktopSticky]);

  function selectSector(idx: number) {
    setActiveIndex(idx);
    setShowBoundary(false);

    if (isDesktopSticky && runwayRef.current) {
      const rect = runwayRef.current.getBoundingClientRect();
      const topAbs = window.scrollY + rect.top;
      const scrollable = Math.max(rect.height - window.innerHeight, 1);
      const targetProgress = (idx + 0.5) / SECTORS.length;
      window.scrollTo({
        top: topAbs + targetProgress * scrollable,
        behavior: "smooth",
      });
    } else {
      setScrollProgress((idx + 0.5) / SECTORS.length);
    }
  }

  function handleTabKeyDown(e: React.KeyboardEvent<HTMLButtonElement>, idx: number) {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      const next = (idx + 1) % SECTORS.length;
      selectSector(next);
      document.getElementById(`sector-tab-${next}`)?.focus();
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = (idx - 1 + SECTORS.length) % SECTORS.length;
      selectSector(prev);
      document.getElementById(`sector-tab-${prev}`)?.focus();
    }
  }

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = stageRef.current;
    if (!el || reducedMotion) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--px", px.toFixed(3));
    el.style.setProperty("--py", py.toFixed(3));
  }

  function handlePointerLeave() {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  }

  const continuousPos = isDesktopSticky
    ? scrollProgress * SECTORS.length
    : activeIndex + 0.5;

  return (
    <section
      id="sectors"
      ref={runwayRef}
      className="scroll-mt-16 border-t border-[var(--border)] bg-[var(--surface)]/50 lg:min-h-[280vh]"
    >
      <div className="lg:sticky lg:top-16 lg:min-h-[calc(100dvh-4rem)] flex items-center section-pad lg:py-10">
        <div className="wrap space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-heading font-semibold text-[var(--ink)] max-w-[24ch]">
              Eight industries. One disciplined process.
            </h2>
            <Link
              href="/project-management"
              className="inline-flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--accent)] whitespace-nowrap shrink-0"
            >
              <span>All eight industries</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-4">
              <div
                aria-hidden="true"
                className="h-px w-full bg-[var(--border)] relative overflow-hidden"
              >
                <div
                  style={{
                    transform: `scaleX(${
                      isDesktopSticky
                        ? Math.max(scrollProgress, 1 / SECTORS.length)
                        : (activeIndex + 1) / SECTORS.length
                    })`,
                  }}
                  className="h-full w-full origin-left bg-[var(--accent)] transition-[transform] duration-200 ease-[var(--ease-out-expo)]"
                />
              </div>

              <div
                role="tablist"
                aria-label="Namibian project industries"
                className="border-b border-[var(--border)] divide-y divide-[var(--border)]"
              >
                {SECTORS.map((sector, idx) => {
                  const selected = idx === activeIndex;
                  return (
                    <button
                      key={sector.id}
                      id={`sector-tab-${idx}`}
                      role="tab"
                      type="button"
                      aria-selected={selected}
                      aria-controls="sector-panel"
                      tabIndex={selected ? 0 : -1}
                      onClick={() => selectSector(idx)}
                      onKeyDown={(e) => handleTabKeyDown(e, idx)}
                      className={`w-full py-3 flex items-center justify-between gap-3 text-left text-ui-sm transition-[color] duration-150 cursor-pointer ${
                        selected
                          ? "font-semibold text-[var(--accent)]"
                          : "font-medium text-[var(--ink-muted)] hover:text-[var(--ink)]"
                      }`}
                    >
                      <span className="truncate">{sector.name}</span>
                      <span
                        aria-hidden="true"
                        className={`text-ui-sm transition-[opacity] duration-150 ${
                          selected ? "opacity-100 text-[var(--accent)]" : "opacity-0"
                        }`}
                      >
                        /
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              id="sector-panel"
              role="tabpanel"
              aria-labelledby={`sector-tab-${activeIndex}`}
              className="lg:col-span-8 space-y-6"
            >
              <div
                ref={stageRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                style={{ "--px": 0, "--py": 0 } as React.CSSProperties}
                className="aspect-[16/9] max-h-[380px] w-full overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface)] border border-[var(--border)] relative"
              >
                {SECTORS.map((sector, idx) => {
                  const isMounted = isDesktopSticky
                    ? idx === 0 || (idx >= activeIndex - 1 && idx <= activeIndex + 1)
                    : idx === activeIndex;

                  if (!isMounted) return null;

                  const localOffset = continuousPos - idx;
                  const isBase = idx === 0;
                  const wipeProgress = isBase
                    ? 1
                    : Math.min(Math.max((localOffset + 0.12) / 0.27, 0), 1);
                  const panDelta = Math.min(Math.max(localOffset - 0.5, -0.75), 0.75);

                  return (
                    <div
                      key={sector.id}
                      aria-hidden={idx !== activeIndex}
                      style={{
                        zIndex: idx + 1,
                        clipPath: isDesktopSticky
                          ? `inset(${((1 - wipeProgress) * 100).toFixed(2)}% 0% 0% 0%)`
                          : "inset(0% 0% 0% 0%)",
                        pointerEvents: idx === activeIndex ? "auto" : "none",
                      }}
                      className="absolute inset-0 animate-stage"
                    >
                      <div
                        style={{
                          transform: reducedMotion
                            ? "none"
                            : `scale(1.09) translate3d(calc(${(panDelta * -28).toFixed(2)}px + var(--px) * -10px), calc(var(--py) * -8px), 0)`,
                        }}
                        className="w-full h-full will-change-transform"
                      >
                        <SectorImage
                          src={sector.image}
                          alt={sector.alt}
                          title={sector.name}
                          loading="eager"
                        />
                      </div>
                    </div>
                  );
                })}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
                >
                  <div
                    style={{
                      transform: reducedMotion
                        ? "none"
                        : "translate3d(calc(var(--px) * 14px), 0, 0)",
                    }}
                    className="absolute inset-y-0 left-1/2 w-px bg-[var(--on-dark)]/28 transition-[transform] duration-150 ease-out"
                  />
                  <div
                    style={{
                      transform: reducedMotion
                        ? "none"
                        : "translate3d(0, calc(var(--py) * 10px), 0)",
                    }}
                    className="absolute inset-x-0 top-1/2 h-px bg-[var(--on-dark)]/28 transition-[transform] duration-150 ease-out"
                  />
                  <div
                    style={{
                      transform: reducedMotion
                        ? "translate(-50%, -50%)"
                        : "translate3d(calc(-50% + var(--px) * 14px), calc(-50% + var(--py) * 10px), 0)",
                    }}
                    className="absolute left-1/2 top-1/2 w-7 h-7 rounded-full border border-[var(--accent-on-dark)]/85 transition-[transform] duration-150 ease-out"
                  />
                </div>
              </div>

              <div
                key={activeSector.id}
                className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start animate-stage"
              >
                <div className="md:col-span-7 space-y-2">
                  <h3 className="font-display text-body font-semibold text-[var(--ink)]">
                    {activeSector.name}
                  </h3>
                  <p className="text-body text-[var(--ink-muted)]">
                    {activeSector.manage}
                  </p>
                  <details
                    open={showBoundary}
                    onToggle={(e) => setShowBoundary((e.currentTarget as HTMLDetailsElement).open)}
                    className="pt-2"
                  >
                    <summary className="inline-flex items-center gap-2 text-ui-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-[color] duration-200 cursor-pointer list-none">
                      <span>Scope to confirm</span>
                      <Plus
                        className={`w-4 h-4 transition-[transform] duration-200 ${
                          showBoundary ? "rotate-45" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="pt-2 text-ui-sm text-[var(--ink-muted)]">
                      {activeSector.scopeToConfirm}
                    </p>
                  </details>
                </div>

                <div className="md:col-span-5 space-y-4">
                  <div className="space-y-1">
                    <p className="text-ui-sm font-semibold text-[var(--accent)]">
                      Deliverable
                    </p>
                    <p className="text-ui-sm text-[var(--ink-muted)]">
                      {activeSector.deliverable}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => openEnquiry(activeSector.name)}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--on-dark)] transition-[background-color,transform] duration-200 ease-[var(--ease-out-expo)] hover:bg-[var(--accent)] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Discuss industry</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
