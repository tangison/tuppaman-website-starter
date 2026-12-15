"use client";

import { Printer } from "lucide-react";

export function PrintDossierButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-elevated)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--ink)] transition-[background-color,color,border-color] duration-200 hover:bg-[var(--ink)] hover:text-[var(--on-dark)] cursor-pointer whitespace-nowrap shrink-0"
    >
      <Printer className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} aria-hidden="true" />
      <span>Save / Print Profile</span>
    </button>
  );
}
