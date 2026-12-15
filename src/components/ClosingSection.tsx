"use client";

import { ArrowUpRight } from "lucide-react";
import { useEnquiry } from "@/components/EnquiryProvider";

export function ClosingSection() {
  const { openEnquiry } = useEnquiry();

  return (
    <section className="relative overflow-hidden bg-[var(--surface)] border-t border-[var(--border)] section-pad">
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute right-6 bottom-0 w-44 sm:w-56 opacity-[0.045]"
      >
        <img
          src="/assets/aistudio/wolf_icon_d027f6e4.png"
          alt=""
          width={320}
          height={320}
          className="w-full h-auto object-contain"
        />
      </div>

      <div className="wrap relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="space-y-3">
          <h2 className="text-heading font-semibold text-[var(--ink)] max-w-[18ch]">
            We manage the project. You manage your business.
          </h2>
          <p className="text-body text-[var(--ink-muted)] max-w-[44ch]">
            Start with a 30-minute discovery call or project brief anywhere in Namibia.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openEnquiry("End-to-End Project Management")}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-7 py-3.5 text-ui-sm font-semibold text-[var(--bg)] transition-[background-color,transform] duration-200 ease-[var(--ease-out-expo)] hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)] self-start md:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Start your project</span>
          <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
