import type { Metadata } from "next";
import { COMPANY_IDENTITY, SITE_CONTACT } from "@/data/tuppaman";
import { SubpageHero } from "@/components/SubpageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Accessibility Statement",
  description:
    "WCAG 2.2 AA accessibility commitment, keyboard navigation, reduced-motion support, and accessible format contact for Tuppaman.",
  alternates: {
    canonical: "/accessibility",
  },
};

export default function AccessibilityPage() {
  return (
    <>
      <SubpageHero
        title="Accessibility Statement."
        description="Committed to clear, keyboard-operable access for every visitor across desktop, mobile, and assistive technologies."
        maxTitleWidthClass="max-w-[18ch]"
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Accessibility Statement"
        currentPath="/accessibility"
      />

      <section className="section-pad">
        <div className="wrap max-w-3xl space-y-10">
          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              Conformance &amp; design standards
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              Tuppaman designs this website against WCAG 2.2 Level AA guidelines. Key measures include semantic landmarks, visible keyboard focus indicators, modal focus trapping and restoration, respects for prefers-reduced-motion and prefers-contrast: more, and descriptive alternative text on all informative media.
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              Request accessible formats or report a barrier
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              If any page, interactive tool, or PDF document (including our{" "}
              <a
                href={COMPANY_IDENTITY.capabilityStatementPdf}
                download="Tuppaman_Company_Profile_Capability_Statement_2027.pdf"
                className="underline underline-offset-4 text-[var(--ink)] hover:text-[var(--accent)]"
              >
                Capability Statement PDF
              </a>
              ) creates a barrier for you, email{" "}
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="font-semibold text-[var(--accent)] underline underline-offset-4"
              >
                {SITE_CONTACT.email}
              </a>{" "}
              or call {SITE_CONTACT.phoneDisplay}. We will provide the information in an accessible format promptly.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
