import type { Metadata } from "next";
import { SITE_CONTACT } from "@/data/tuppaman";
import { SubpageHero } from "@/components/SubpageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description:
    "How Tuppaman collects, secures, and limits enquiry and project brief information across Namibia.",
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <>
      <SubpageHero
        title="Privacy Notice."
        description="How Tuppaman handles enquiry records, project readiness submissions, and direct email communications."
        maxTitleWidthClass="max-w-[16ch]"
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Privacy Notice"
        currentPath="/privacy"
      />

      <section className="section-pad">
        <div className="wrap max-w-3xl space-y-10">
          <p className="text-ui-sm text-[var(--ink-muted)]">
            Last reviewed: January 2027 · Responsible entity: Tuppaman (sister company of Tangison Technologies CC, Reg. CC/2026/10147, Windhoek, Namibia).
          </p>

          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              Information we collect
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              When you submit a project brief or readiness assessment on this website, we collect only the details you choose to provide: your full name, telephone number, optional email address, project sector or location, indicative budget bracket, and project description.
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              How your information is used
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              Enquiry details are dispatched directly to {SITE_CONTACT.email} solely to review your scope request, prepare an assessment or proposal, and send you a confirmation receipt when you provide an email address. Tuppaman does not sell client contact data or share briefs with unrelated third-party brokers.
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              Retention and your rights
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              Project enquiries are retained only as long as reasonably necessary to respond to your mandate or comply with commercial recordkeeping duties in Namibia. You may request access, correction, or deletion of any submitted brief at any time by writing to{" "}
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="font-semibold text-[var(--accent)] underline underline-offset-4"
              >
                {SITE_CONTACT.email}
              </a>{" "}
              or calling {SITE_CONTACT.phoneDisplay}.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
