"use client";

import React, { useEffect, useRef } from "react";
import { SectorImage } from "@/components/SectorImage";
import { subscribeScroll } from "@/lib/scrollBus";

export type ScrollImageMode = "reveal" | "parallax" | "pan" | "aperture";

interface ScrollCraftImageProps {
  src: string;
  alt: string;
  title?: string;
  loading?: "eager" | "lazy";
  mode?: ScrollImageMode;
  className?: string;
}

export function ScrollCraftImage({
  src,
  alt,
  title,
  loading = "lazy",
  mode = "parallax",
  className = "",
}: ScrollCraftImageProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.style.setProperty("--img-p", "0.5");
      el.style.setProperty("--reveal-p", "1");
      return;
    }

    return subscribeScroll(() => {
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
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = frameRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--px", px.toFixed(3));
    el.style.setProperty("--py", py.toFixed(3));
  }

  function handlePointerLeave() {
    const el = frameRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
  }

  let layerStyle: React.CSSProperties;

  if (mode === "reveal") {
    layerStyle = {
      clipPath:
        "inset(calc((1 - var(--reveal-p)) * 10%) calc((1 - var(--reveal-p)) * 6%) calc((1 - var(--reveal-p)) * 10%) calc((1 - var(--reveal-p)) * 6%) round 0.75rem)",
      transform:
        "scale(calc(1.12 - var(--reveal-p) * 0.06)) translate3d(calc(var(--px) * -8px), calc((var(--img-p) - 0.5) * -22px + var(--py) * -6px), 0)",
    };
  } else if (mode === "pan") {
    layerStyle = {
      transform:
        "scale(1.12) translate3d(calc((var(--img-p) - 0.5) * -46px + var(--px) * -8px), calc(var(--py) * -6px), 0)",
    };
  } else if (mode === "aperture") {
    layerStyle = {
      transform:
        "scale(calc(1.15 - var(--img-p) * 0.09)) translate3d(calc(var(--px) * -8px), calc((var(--img-p) - 0.5) * -26px + var(--py) * -6px), 0)",
    };
  } else {
    layerStyle = {
      transform:
        "scale(1.12) translate3d(calc(var(--px) * -8px), calc((var(--img-p) - 0.5) * -44px + var(--py) * -6px), 0)",
    };
  }

  return (
    <div
      ref={frameRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--img-p": 0.5,
          "--reveal-p": 1,
          "--px": 0,
          "--py": 0,
        } as React.CSSProperties
      }
      className={`overflow-hidden rounded-[var(--radius-md)] bg-[var(--surface)] border border-[var(--border)] relative ${className}`}
    >
      <div
        style={layerStyle}
        className="w-full h-full will-change-transform scroll-craft-layer"
      >
        <SectorImage src={src} alt={alt} title={title} loading={loading} />
      </div>
    </div>
  );
}
