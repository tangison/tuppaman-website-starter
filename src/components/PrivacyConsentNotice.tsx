"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { subscribeScroll } from "@/lib/scrollBus";

const CONSENT_STORAGE_KEY = "tuppaman_privacy_choice_v1";

type ConsentChoice = "essential" | "all";

interface NavigatorWithGpc extends Navigator {
  globalPrivacyControl?: boolean;
}

export function PrivacyConsentNotice() {
  const [eligible, setEligible] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const nav = window.navigator as NavigatorWithGpc;
      if (nav.globalPrivacyControl) {
        window.localStorage.setItem(CONSENT_STORAGE_KEY, "essential");
        return;
      }
      const existing = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!existing) {
        setEligible(true);
        if (window.scrollY > 120) {
          setVisible(true);
        }
      }
    } catch {
      // Storage blocked; avoid blocking page usage
    }
  }, []);

  useEffect(() => {
    if (!eligible || visible) return;
    return subscribeScroll(() => {
      if (window.scrollY > 120) {
        setVisible(true);
      }
    });
  }, [eligible, visible]);

  function saveChoice(choice: ConsentChoice) {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
      window.dispatchEvent(
        new CustomEvent("tuppaman:consent-updated", { detail: choice })
      );
    } catch {
      // Ignore storage write restriction
    }
    setEligible(false);
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <aside
      aria-label="Privacy preference notice"
      data-testid="privacy-consent-banner"
      className="no-print fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-40 animate-stage"
    >
      <div className="rounded-[var(--radius-md)] border border-white/20 bg-[var(--surface-dark)]/95 backdrop-blur-xl text-[var(--on-dark)] p-4 sm:p-5 shadow-2xl space-y-3">
        <div className="space-y-1">
          <p className="font-display text-ui-sm font-semibold text-[var(--on-dark)]">
            Privacy preferences
          </p>
          <p className="text-xs leading-relaxed text-[var(--on-dark-muted)]">
            This site uses essential browser storage only and loads zero advertising trackers. Read our{" "}
            <Link
              href="/cookies"
              className="underline decoration-white/30 underline-offset-4 text-[var(--on-dark)] hover:text-[var(--accent-on-dark)]"
            >
              cookie notice
            </Link>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            data-testid="consent-essential"
            onClick={() => saveChoice("essential")}
            className="flex-1 rounded-full border border-white/30 bg-transparent px-4 py-2 text-xs font-semibold text-[var(--on-dark)] transition-[background-color,color] duration-150 hover:bg-white/15 whitespace-nowrap cursor-pointer min-h-[38px]"
          >
            Essential only
          </button>
          <button
            type="button"
            data-testid="consent-accept"
            onClick={() => saveChoice("all")}
            className="flex-1 rounded-full border border-white/30 bg-[var(--bg)] px-4 py-2 text-xs font-semibold text-[var(--ink)] transition-[background-color,color] duration-150 hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)] whitespace-nowrap cursor-pointer min-h-[38px]"
          >
            Accept all
          </button>
        </div>
      </div>
    </aside>
  );
}
