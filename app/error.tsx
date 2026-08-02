"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ButtonLink } from "@/components/Button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    if (typeof console !== "undefined") {
      console.error("Tuppaman runtime error:", error);
    }
  }, [error]);

  return (
    <section className="surface-paper min-h-[80vh] flex items-center px-6 pt-[140px] pb-[80px]">
      <div className="max-w-[760px] mx-auto text-center">
        <p className="eyebrow">Server error</p>
        <h1
          className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.85] text-ink"
          style={{ fontSize: "clamp(48px,7vw,98px)" }}
        >
          Something broke.
        </h1>
        <p className="mt-6 mb-8 text-muted text-[18px] leading-[1.55] max-w-[520px] mx-auto">
          An unexpected error occurred while rendering this page. You can try again, or start a fresh inquiry and we will pick it up from there.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <button type="button" className="button button-bronze button-wide" onClick={reset}>
            Try again
          </button>
          <ButtonLink href="/contact" variant="ghost">
            Go to contact
          </ButtonLink>
        </div>
        {error?.digest ? (
          <p className="mt-8 text-muted text-[12px]">Reference: {error.digest}</p>
        ) : null}
        <p className="mt-4 text-muted text-[12px]">
          Or return to the{" "}
          <Link href="/" className="underline underline-offset-4 hover:text-bronze">
            Tuppaman home
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
