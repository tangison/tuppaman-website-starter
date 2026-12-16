"use client";

import Link from "next/link";
import React, { useEffect, useRef } from "react";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { COMPANY_IDENTITY, SITE_CONTACT } from "@/data/tuppaman";
import { TangisonLogo } from "@/components/TangisonLogo";
import { subscribeScroll } from "@/lib/scrollBus";

export function SiteFooter() {
  const footerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      el.style.setProperty("--foot-p", "1");
      return;
    }

    return subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.top > vh + 120) return;

      const raw =
        (vh - rect.top) / Math.max(Math.min(rect.height * 0.85, vh * 0.72), 1);
      const progress = Math.min(Math.max(raw, 0), 1);
      el.style.setProperty("--foot-p", progress.toFixed(4));
    });
  }, []);

  return (
    <footer
      ref={footerRef}
      style={{ "--foot-p": 1 } as React.CSSProperties}
      className="bg-[var(--bg)] pt-10 sm:pt-14 pb-8 sm:pb-12"
    >
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[var(--radius-lg)] bg-[var(--surface-dark)] text-[var(--on-dark)] p-5 sm:p-8 lg:p-10">
          <img
            src="/images/namib-dunes-footer.jpg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover object-center"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[var(--surface-dark)]/30"
          />

          <div className="relative z-10 rounded-[var(--radius-md)] bg-[var(--surface-dark)]/68 backdrop-blur-2xl border border-white/20 shadow-[0_32px_72px_-18px_rgba(20,7,0,0.72)] p-7 sm:p-10 lg:p-14 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[var(--border-dark)]">
          <div className="md:col-span-5 space-y-4">
            <h2 className="font-display text-heading font-semibold text-[var(--on-dark)] max-w-[18ch]">
              From concept to completion. Managed with precision.
            </h2>
            <p className="text-body text-[var(--on-dark)]/80 max-w-[40ch]">
              AI-first independent Namibian project management and delivery. Where instinct meets precision.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-ui-sm font-semibold text-[var(--on-dark)]">Navigation</p>
            <ul className="space-y-2 text-body">
              <li>
                <Link
                  href="/"
                  className="text-[var(--on-dark)]/80 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-[var(--on-dark)]/80 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                >
                  Services &amp; Packages
                </Link>
              </li>
              <li>
                <Link
                  href="/project-management"
                  className="text-[var(--on-dark)]/80 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/client-portal"
                  className="text-[var(--accent-on-dark)] font-semibold transition-[opacity] duration-200 hover:opacity-85"
                >
                  Client Portal
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-[var(--on-dark)]/80 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                >
                  Company Profile
                </Link>
              </li>
              <li>
                <Link
                  href="/brand"
                  className="text-[var(--on-dark)]/80 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                >
                  Email &amp; Brand Kit
                </Link>
              </li>
              <li>
                <a
                  href={COMPANY_IDENTITY.capabilityStatementPdf}
                  download="Tuppaman_Company_Profile_Capability_Statement_2027.pdf"
                  className="text-[var(--on-dark)]/80 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                >
                  Capability Statement (PDF)
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-[var(--on-dark)]/80 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-ui-sm font-semibold text-[var(--on-dark)]">Direct contact</p>
            <div className="space-y-2 text-body">
              <div>
                <a
                  href={`mailto:${SITE_CONTACT.email}`}
                  className="inline-flex items-center gap-1.5 text-[var(--on-dark)] underline decoration-white/25 underline-offset-4 transition-[color] duration-200 hover:text-[var(--accent-on-dark)]"
                >
                  <span>{SITE_CONTACT.email}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
              <div>
                <a
                  href={SITE_CONTACT.phoneHref}
                  className="text-[var(--on-dark)]/90 tabular transition-[color] duration-200 hover:text-[var(--accent-on-dark)]"
                >
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </div>
              <div>
                <a
                  href={SITE_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--on-dark)]/80 transition-[color] duration-200 hover:text-[var(--on-dark)]"
                >
                  <span>WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 text-ui-sm text-[var(--on-dark)]/80">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>© {COMPANY_IDENTITY.edition} {COMPANY_IDENTITY.name}</span>
              <span>{COMPANY_IDENTITY.sisterCompany} ({COMPANY_IDENTITY.parentReg})</span>
              <span>{COMPANY_IDENTITY.market}</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[var(--on-dark)]/70">
              <Link href="/privacy" className="py-0.5 hover:text-[var(--on-dark)] underline decoration-white/20 underline-offset-4">
                Privacy
              </Link>
              <Link href="/terms" className="py-0.5 hover:text-[var(--on-dark)] underline decoration-white/20 underline-offset-4">
                Terms
              </Link>
              <Link href="/cookies" className="py-0.5 hover:text-[var(--on-dark)] underline decoration-white/20 underline-offset-4">
                Cookies
              </Link>
              <Link href="/accessibility" className="py-0.5 hover:text-[var(--on-dark)] underline decoration-white/20 underline-offset-4">
                Accessibility
              </Link>
              <a href="/llms.txt" className="py-0.5 hover:text-[var(--on-dark)] underline decoration-white/20 underline-offset-4">
                llms.txt
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-ui-sm font-medium text-[var(--on-dark)] transition-[background-color,color,border-color] duration-200 hover:bg-[var(--on-dark)] hover:text-[var(--ink)] self-start sm:self-auto cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="pt-8 border-t border-white/15 overflow-hidden flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div
            style={{
              opacity: "calc(0.25 + var(--foot-p) * 0.75)",
              transform:
                "translate3d(0, calc((1 - var(--foot-p)) * 36px), 0) scale(calc(0.95 + var(--foot-p) * 0.05))",
              clipPath:
                "inset(0% 0% calc((1 - var(--foot-p)) * 100%) 0%)",
            }}
            className="w-2/3 sm:w-1/2 max-w-[400px] will-change-transform origin-bottom-left scroll-craft-layer"
          >
            <img
              src="/assets/aistudio/tuppman_logo_6f27f07d.png"
              alt="Tuppaman"
              width={1979}
              height={428}
              className="w-full h-auto object-contain brightness-0 invert select-none"
            />
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            <a
              href={SITE_CONTACT.tangisonUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Tangison Technologies CC"
              className="inline-flex flex-col items-start lg:items-end gap-2 group"
            >
              <span className="text-ui-sm font-medium text-[var(--on-dark)]/70 group-hover:text-[var(--on-dark)] transition-[color] duration-200">
                A sister company of
              </span>
              <TangisonLogo tone="dark" size="md" />
            </a>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-ui-sm text-[var(--on-dark)]/75">
              <a
                href={SITE_CONTACT.tangisonUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-on-dark)] transition-[color] duration-200"
              >
                <span>tangison.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
              <a
                href={SITE_CONTACT.tangisonStudioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[var(--accent-on-dark)] transition-[color] duration-200"
              >
                <span>studio.tangison.com</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
