"use client";

import React, { useEffect, useRef, useState } from "react";
import { subscribeScroll } from "@/lib/scrollBus";

interface ScrollCraftVideoProps {
  src: string;
  poster: string;
  alt: string;
  className?: string;
}

export function ScrollCraftVideo({
  src,
  poster,
  alt,
  className = "",
}: ScrollCraftVideoProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  useEffect(() => {
    const el = frameRef.current;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const syncMotion = () => {
      const prefersReduced = mq.matches;
      setReducedMotion(prefersReduced);
      if (videoRef.current) {
        if (prefersReduced) {
          videoRef.current.pause();
        } else {
          videoRef.current.play().catch(() => {});
        }
      }
      if (el && prefersReduced) {
        el.style.setProperty("--img-p", "0.5");
        el.style.setProperty("--reveal-p", "1");
      }
    };

    syncMotion();
    mq.addEventListener("change", syncMotion);

    const unsubscribe = subscribeScroll(() => {
      if (!el || mq.matches) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const total = vh + rect.height;
      const raw = total > 0 ? (vh - rect.top) / total : 0.5;
      const progress = Math.min(Math.max(raw, 0), 1);
      const revealRaw = Math.min(
        Math.max((vh * 0.94 - rect.top) / (vh * 0.42), 0),
        1
      );
      el.style.setProperty("--img-p", progress.toFixed(4));
      el.style.setProperty("--reveal-p", revealRaw.toFixed(4));
    });

    return () => {
      mq.removeEventListener("change", syncMotion);
      unsubscribe();
    };
  }, []);

  return (
    <div
      ref={frameRef}
      style={
        {
          "--img-p": 0.5,
          "--reveal-p": 1,
        } as React.CSSProperties
      }
      className={`overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface-dark)] border border-[var(--border)] relative ${className}`}
    >
      <div
        style={{
          clipPath:
            "inset(calc((1 - var(--reveal-p)) * 10%) calc((1 - var(--reveal-p)) * 6%) calc((1 - var(--reveal-p)) * 10%) calc((1 - var(--reveal-p)) * 6%) round 0.75rem)",
          transform:
            "scale(calc(1.1 - var(--reveal-p) * 0.05)) translate3d(0, calc((var(--img-p) - 0.5) * -22px), 0)",
        }}
        className="w-full h-full will-change-transform scroll-craft-layer"
      >
        {videoFailed || reducedMotion ? (
          <img
            src={poster}
            alt={alt}
            className="w-full h-full object-cover"
          />
        ) : (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={poster}
            aria-label={alt}
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover"
          >
            <source src={src} type="video/mp4" />
          </video>
        )}
      </div>
    </div>
  );
}
