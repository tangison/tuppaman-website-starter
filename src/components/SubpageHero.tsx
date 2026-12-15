"use client";

import React, { useEffect, useRef } from "react";
import { subscribeScroll } from "@/lib/scrollBus";

interface SubpageHeroProps {
  title: string;
  description: string;
  action?: React.ReactNode;
  maxTitleWidthClass?: string;
  backgroundImage?: string;
  backgroundAlt?: string;
}

export function SubpageHero({
  title,
  description,
  action,
  maxTitleWidthClass = "max-w-[16ch]",
  backgroundImage,
  backgroundAlt = "",
}: SubpageHeroProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isPhoto = Boolean(backgroundImage);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.style.setProperty("--hero-p", "0");
      return;
    }

    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const total = Math.max(rect.height, 1);
      const progress = Math.min(Math.max(-rect.top / total, 0), 1);
      el.style.setProperty("--hero-p", progress.toFixed(4));
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      data-hero-banner={isPhoto ? "photo" : undefined}
      style={{ "--hero-p": 0 } as React.CSSProperties}
      className={`relative overflow-hidden ${
        isPhoto
          ? "min-h-[58vh] sm:min-h-[64vh] flex items-end bg-[var(--surface-dark)] pt-32 pb-14 md:pb-18"
          : "pt-28 sm:pt-32 pb-12 md:pb-16 bg-gradient-to-b from-[var(--surface)] to-[var(--bg)]"
      }`}
    >
      {backgroundImage ? (
        <>
          <div
            aria-hidden="true"
            style={{
              transform: "scale(1.06) translate3d(0, calc(var(--hero-p) * 44px), 0)",
            }}
            className="pointer-events-none absolute inset-0 will-change-transform scroll-craft-layer"
          >
            <img
              src={backgroundImage}
              alt={backgroundAlt}
              className="w-full h-full object-cover object-center select-none"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[var(--surface-dark)]/82 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--surface-dark)]/92 via-[var(--surface-dark)]/56 to-[var(--surface-dark)]/28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-[var(--bg)] border-t border-[var(--accent)]"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          style={{
            transform: "translate3d(0, calc(var(--hero-p) * -28px), 0)",
          }}
          className="pointer-events-none absolute inset-0 opacity-45 will-change-transform scroll-craft-layer"
        >
          <div className="wrap h-full border-x border-[var(--border)] grid grid-cols-3">
            <div className="border-r border-[var(--border)] h-full" />
            <div className="border-r border-[var(--border)] h-full" />
            <div className="h-full" />
          </div>
        </div>
      )}

      <div
        style={{
          transform: "translate3d(0, calc(var(--hero-p) * -14px), 0)",
        }}
        className="relative z-10 wrap space-y-4 will-change-transform scroll-craft-layer"
      >
        <h1
          className={`font-display font-bold text-subhero ${
            isPhoto ? "text-[var(--on-dark)]" : "text-[var(--ink)]"
          } ${maxTitleWidthClass}`}
        >
          {title}
        </h1>
        {action ? (
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
            <p
              className={`text-body max-w-[48ch] ${
                isPhoto ? "text-[var(--on-dark)]/85" : "text-[var(--ink-muted)]"
              }`}
            >
              {description}
            </p>
            {action}
          </div>
        ) : (
          <p
            className={`text-body max-w-[48ch] ${
              isPhoto ? "text-[var(--on-dark)]/85" : "text-[var(--ink-muted)]"
            }`}
          >
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
