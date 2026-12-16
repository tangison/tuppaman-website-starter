"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONTACT } from "@/data/tuppaman";
import { TuppamanLogo } from "@/components/TuppamanLogo";
import { TangisonLogo } from "@/components/TangisonLogo";
import { MendozerLogo } from "@/components/MendozerLogo";
import { HeroEnquiryButton } from "@/components/HeroEnquiryButton";
import { subscribeScroll } from "@/lib/scrollBus";

export function AllianceSplitBand() {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.style.setProperty("--ally-p", "1");
      return;
    }

    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const raw = (vh * 0.92 - rect.top) / Math.max(vh * 0.45, 1);
      const progress = Math.min(Math.max(raw, 0), 1);
      el.style.setProperty("--ally-p", progress.toFixed(4));
    });
  }, []);

  return (
    <section
      ref={ref}
      style={{ "--ally-p": 1 } as React.CSSProperties}
      className="section-pad border-t border-[var(--border)] bg-[var(--bg)]"
    >
      <div className="wrap">
        <div
          style={{
            clipPath: "inset(0% calc((1 - var(--ally-p)) * 18%) 0% 0%)",
          }}
          className="scroll-craft-layer grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-5 space-y-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
              <TuppamanLogo tone="light" size="sm" />
              <span aria-hidden="true" className="text-[var(--accent)] font-semibold">
                ×
              </span>
              <TangisonLogo tone="light" size="sm" />
              <span aria-hidden="true" className="text-[var(--accent)] font-semibold">
                ×
              </span>
              <MendozerLogo tone="light" size="sm" />
            </div>
            <h2 className="text-heading font-semibold text-[var(--ink)] max-w-[20ch]">
              Sister company of Tangison Technologies.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6 lg:border-l lg:border-[var(--border)] lg:pl-10">
            <p className="text-body text-[var(--ink-muted)] max-w-[50ch]">
              Part of Tangison Technologies CC (Reg. CC/2026/10147) alongside field partner Mendozer Investments, uniting AI project controls, enterprise ICT, construction, and industrial capacity across Namibia.
            </p>
            <div className="flex flex-wrap items-center gap-5">
              <HeroEnquiryButton
                label="Start a project"
                sector="End-to-End Project Management"
                tone="accent"
              />
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--accent)]"
              >
                <span>Company profile</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link
                href="/client-portal"
                className="inline-flex items-center gap-1.5 text-ui-sm font-medium text-[var(--ink-muted)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--ink)]"
              >
                <span>Client Portal</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <a
                href={SITE_CONTACT.tangisonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-ui-sm font-medium text-[var(--ink-muted)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--ink)]"
              >
                <span>tangison.com</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
