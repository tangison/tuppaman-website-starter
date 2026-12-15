"use client";

import { ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/components/EnquiryProvider";

interface HeroActionProps {
  label?: string;
  sector?: string;
  tone?: "dark" | "light";
}

export function HeroEnquiryButton({
  label = "Start your project",
  sector = "End-to-End Project Management",
  tone = "dark",
}: HeroActionProps) {
  const { openEnquiry } = useEnquiry();

  const surfaceStyles =
    tone === "light"
      ? "bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)]"
      : "bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)]";

  return (
    <button
      type="button"
      onClick={() => openEnquiry(sector)}
      className={`inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-ui-sm font-semibold transition-[background-color,color,transform] duration-200 ease-[var(--ease-out-expo)] active:scale-[0.99] whitespace-nowrap shrink-0 cursor-pointer ${surfaceStyles}`}
    >
      <span>{label}</span>
      <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
    </button>
  );
}
