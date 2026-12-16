import type { Metadata } from "next";
import { SITE_CONTACT } from "@/data/tuppaman";
import { SubpageHero } from "@/components/SubpageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PrivacyPreferenceControl } from "@/components/PrivacyPreferenceControl";

export const metadata: Metadata = {
  title: "Cookie & Privacy Preferences",
  description:
    "Zero advertising trackers, essential storage disclosure, and Global Privacy Control (Sec-GPC: 1) support.",
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiesPage() {
  return (
    <>
      <SubpageHero
        title="Cookie & Preference Notice."
        description="Minimal essential storage, zero third-party ad pixels, and automatic Sec-GPC signal respect."
        maxTitleWidthClass="max-w-[18ch]"
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Cookie & Preference Notice"
        currentPath="/cookies"
      />

      <section className="section-pad">
        <div className="wrap max-w-3xl space-y-10">
          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              How this website uses storage
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              Tuppaman does not load advertising pixels, cross-site profiling beacons, or behavioural marketing scripts. Local browser storage is used only to record your privacy preference selection and deliver essential interactive controls cleanly.
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              Global Privacy Control (GPC)
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              When your browser signals Global Privacy Control (Sec-GPC: 1 or navigator.globalPrivacyControl), this site automatically defaults to Essential Only mode without showing an opt-in prompt.
            </p>
          </div>

          <PrivacyPreferenceControl />

          <p className="text-ui-sm text-[var(--ink-muted)]">
            Questions about technical storage or data handling: {SITE_CONTACT.email}.
          </p>
        </div>
      </section>
    </>
  );
}
