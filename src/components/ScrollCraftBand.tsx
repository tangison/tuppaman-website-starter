"use client";

import React, { useEffect, useRef } from "react";
import { subscribeScroll } from "@/lib/scrollBus";

interface ScrollCraftBandProps {
  children: React.ReactNode;
  className?: string;
  variant?: "rise" | "rule";
  id?: string;
}

export function ScrollCraftBand({
  children,
  className = "",
  variant = "rise",
  id,
}: ScrollCraftBandProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.style.setProperty("--band-p", "1");
      return;
    }

    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const raw = (vh * 0.94 - rect.top) / Math.max(vh * 0.44, 1);
      const progress = Math.min(Math.max(raw, 0), 1);
      el.style.setProperty("--band-p", progress.toFixed(4));
    });
  }, []);

  if (variant === "rule") {
    const hasWrap = /\bwrap\b/.test(className);
    const outerClass = hasWrap ? className : `h-full flex flex-col`;
    const innerClass = hasWrap
      ? "will-change-transform scroll-craft-layer"
      : `flex-1 will-change-transform scroll-craft-layer ${className}`;

    return (
      <div
        ref={ref}
        id={id}
        style={{ "--band-p": 1 } as React.CSSProperties}
        className={outerClass}
      >
        <div
          aria-hidden="true"
          className="h-px w-full bg-[var(--border)] mb-8 overflow-hidden"
        >
          <div
            style={{ transform: "scaleX(var(--band-p))" }}
            className="h-full w-full origin-left bg-[var(--accent)] scroll-craft-layer"
          />
        </div>
        <div
          style={{
            opacity: "calc(0.35 + var(--band-p) * 0.65)",
            transform: "translate3d(0, calc((1 - var(--band-p)) * 22px), 0)",
          }}
          className={innerClass}
        >
          {children}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      id={id}
      style={{ "--band-p": 1 } as React.CSSProperties}
      className="w-full"
    >
      <div
        style={{
          opacity: "calc(0.35 + var(--band-p) * 0.65)",
          transform: "translate3d(0, calc((1 - var(--band-p)) * 22px), 0)",
        }}
        className={`will-change-transform scroll-craft-layer ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
