"use client";

import { useState } from "react";
import { Building2 } from "lucide-react";

interface SectorImageProps {
  src: string;
  alt: string;
  title?: string;
  loading?: "eager" | "lazy";
  className?: string;
}

export function SectorImage({
  src,
  alt,
  title,
  loading = "lazy",
  className = "",
}: SectorImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[var(--surface)] text-[var(--ink-muted)] p-6 ${className}`}
      >
        <Building2 className="w-8 h-8 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-ui-sm font-medium text-[var(--ink)]">
          {title || "Project visual"}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
