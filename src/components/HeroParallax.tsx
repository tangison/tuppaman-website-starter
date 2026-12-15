"use client";

import React, { useEffect, useRef } from "react";
import { subscribeScroll } from "@/lib/scrollBus";

interface HeroParallaxProps {
  children: React.ReactNode;
}

export function HeroParallax({ children }: HeroParallaxProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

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
      data-hero-banner="true"
      style={{ "--hero-p": 0 } as React.CSSProperties}
      className="relative min-h-[100dvh] w-full overflow-hidden flex flex-col justify-end bg-[var(--surface-dark)] text-[var(--on-dark)]"
    >
      {children}
    </section>
  );
}
