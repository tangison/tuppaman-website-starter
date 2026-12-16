"use client";

import { useEffect, useState } from "react";

const CONSENT_STORAGE_KEY = "tuppaman_privacy_choice_v1";

export function PrivacyPreferenceControl() {
  const [choice, setChoice] = useState<string>("Not yet set");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      setChoice(saved === "all" ? "Accept all" : saved === "essential" ? "Essential only" : "Essential only (default)");
    } catch {
      setChoice("Essential only");
    }
  }, []);

  function update(next: "essential" | "all") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, next);
      setChoice(next === "all" ? "Accept all" : "Essential only");
    } catch {
      // Ignore restricted storage
    }
  }

  return (
    <div className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4">
      <div className="space-y-1">
        <p className="text-ui-sm font-semibold text-[var(--accent)]">Current selection</p>
        <p className="font-display text-body font-semibold text-[var(--ink)]">{choice}</p>
      </div>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => update("essential")}
          className="rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--ink)] hover:border-[var(--ink)] cursor-pointer"
        >
          Use Essential only
        </button>
        <button
          type="button"
          onClick={() => update("all")}
          className="rounded-full border border-[var(--border)] bg-[var(--ink)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--on-dark)] hover:bg-[var(--accent)] cursor-pointer"
        >
          Accept all preferences
        </button>
      </div>
    </div>
  );
}
