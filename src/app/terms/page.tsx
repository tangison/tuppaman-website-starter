import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY_IDENTITY, SITE_CONTACT } from "@/data/tuppaman";
import { SubpageHero } from "@/components/SubpageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Terms & Scope Boundaries",
  description:
    "Website usage terms, indicative N$ package benchmarks, and statutory role separation for Tuppaman.",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <SubpageHero
        title="Terms & Scope Boundaries."
        description="Governing terms for website use, starting fee benchmarks, and reserved statutory boundaries."
        maxTitleWidthClass="max-w-[18ch]"
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Terms & Scope Boundaries"
        currentPath="/terms"
      />

      <section className="section-pad">
        <div className="wrap max-w-3xl space-y-10">
          <p className="text-ui-sm text-[var(--ink-muted)]">
            Last reviewed: January 2027 · {COMPANY_IDENTITY.name} ({COMPANY_IDENTITY.sisterCompany}, {COMPANY_IDENTITY.parentReg}).
          </p>

          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              1. Indicative starting packages
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              Starting fee benchmarks listed on this site (including From N$5,000 for Project Readiness Assessments, From N$15,000 for Project Execution Plans, and From N$12,500 per month for Independent Oversight) represent planning scope baselines. Formal engagements take effect only upon a written mandate agreement signed by both parties specifying deliverables, timelines, travel, and fees.
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              2. Reserved statutory professions
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              Tuppaman provides independent client-side project management, planning controls, procurement administration, and coordination. Regulated engineering sign-offs, architectural designs, quantity surveying valuations, legal advice, and licensed construction works remain exclusively with qualified registered specialists appointed for your project.
            </p>
          </div>

          <div className="space-y-4 border-t border-[var(--border)] pt-6">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              3. Governing law &amp; enquiries
            </h2>
            <p className="text-body text-[var(--ink-muted)]">
              These website terms are governed by the laws of the Republic of Namibia. For questions regarding commercial engagements or documentation, contact{" "}
              <a
                href={`mailto:${SITE_CONTACT.email}`}
                className="font-semibold text-[var(--accent)] underline underline-offset-4"
              >
                {SITE_CONTACT.email}
              </a>{" "}
              or review our{" "}
              <Link href="/about" className="underline underline-offset-4 text-[var(--ink)]">
                Company Profile
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
