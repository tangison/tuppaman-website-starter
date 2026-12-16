"use client";

import { useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, RotateCcw } from "lucide-react";
import { SITE_CONTACT } from "@/data/tuppaman";

export default function RouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Tuppaman Route Error]", {
      message: error.message,
      digest: error.digest,
    });
  }, [error]);

  return (
    <section className="pt-32 pb-20 bg-[var(--bg)] min-h-[70vh] flex items-center">
      <div className="wrap max-w-3xl space-y-6">
        <p className="text-ui-sm font-semibold text-[var(--accent)]">
          Unexpected interruption
        </p>
        <h1 className="font-display font-bold text-subhero text-[var(--ink)] max-w-[18ch]">
          Something interrupted this page.
        </h1>
        <p className="text-body text-[var(--ink-muted)] max-w-[50ch]">
          Your details have not been lost if you have not submitted yet. Retry loading this view or reach our desk directly.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-ui-sm font-semibold text-[var(--on-dark)] transition-[background-color] duration-200 hover:bg-[var(--accent)] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Try again</span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-3 text-ui-sm font-semibold text-[var(--ink)] transition-[border-color] duration-200 hover:border-[var(--ink)]"
          >
            <span>Return home</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-6 text-ui-sm text-[var(--ink-muted)]">
          <a
            href={`mailto:${SITE_CONTACT.email}`}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] hover:text-[var(--accent)]"
          >
            <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>{SITE_CONTACT.email}</span>
          </a>
          <a
            href={SITE_CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] tabular hover:text-[var(--accent)]"
          >
            <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
            <span>{SITE_CONTACT.phoneDisplay}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
