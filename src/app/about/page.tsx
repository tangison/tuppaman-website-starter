import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import {
  AI_DELIVERY_PILLARS,
  BUSINESS_DIVISIONS,
  COMPANY_DIRECTION,
  COMPANY_IDENTITY,
  CONCEPT_PHASES,
  GOVERNANCE_PILLARS,
  INDEPENDENCE_COMMITMENTS,
  SECTORS,
  SERVICE_LINES,
  SITE_CONTACT,
  STRATEGIC_ALLIANCE_STATEMENT,
  STRATEGIC_PARTNERS,
} from "@/data/tuppaman";
import { SubpageHero } from "@/components/SubpageHero";
import { ScrollCraftBand } from "@/components/ScrollCraftBand";
import { PrintDossierButton } from "@/components/PrintDossierButton";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ClosingSection } from "@/components/ClosingSection";
import { TuppamanLogo } from "@/components/TuppamanLogo";
import { TangisonLogo } from "@/components/TangisonLogo";
import { MendozerLogo } from "@/components/MendozerLogo";

export const metadata: Metadata = {
  title: "Company Profile & Capability Statement",
  description:
    "2027 corporate profile and capability statement for Tuppaman, an AI-first independent project management firm across Namibia in partnership with Tangison Technologies and Mendozer Investments.",
  alternates: {
    canonical: "/about",
  },
};

const CORE_VALUES = [
  "Accountability",
  "Integrity",
  "Independence",
  "Transparency",
  "Precision",
  "Excellence",
] as const;

export default function AboutPage() {
  return (
    <>
      <SubpageHero
        title="Company Profile & Capability Statement."
        description="AI-First Independent Project Management & Delivery across Namibia. Where instinct meets precision."
        maxTitleWidthClass="max-w-[18ch]"
        backgroundImage="/images/namib-dunes-footer.jpg"
        backgroundAlt="Namibian desert ridge landscape representing endurance and clarity"
        action={
          <div className="no-print flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={COMPANY_IDENTITY.capabilityStatementPdf}
              download="Tuppaman_Company_Profile_Capability_Statement_2027.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--surface-elevated)] transition-[background-color] duration-200 hover:bg-[var(--bg)] hover:text-[var(--ink)] whitespace-nowrap shrink-0"
            >
              <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Download PDF</span>
            </a>
            <a
              href={COMPANY_IDENTITY.capabilityStatementPdf}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[var(--surface-dark)]/60 backdrop-blur-md px-5 py-2.5 text-ui-sm font-semibold text-[var(--on-dark)] transition-[background-color,color,border-color] duration-200 hover:bg-[var(--bg)] hover:text-[var(--ink)] whitespace-nowrap shrink-0"
            >
              <FileText className="w-4 h-4 text-[var(--accent-on-dark)]" strokeWidth={1.75} aria-hidden="true" />
              <span>View PDF</span>
            </a>
            <PrintDossierButton />
          </div>
        }
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Company Profile"
        currentPath="/about"
      />

      <section className="section-pad">
        <div className="wrap space-y-16">
          <ScrollCraftBand className="border-y border-[var(--border)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
              <div className="py-6 sm:pr-6 space-y-1">
                <p className="text-ui-sm font-semibold text-[var(--accent)]">Leadership</p>
                <p className="font-display text-body font-semibold text-[var(--ink)]">
                  {COMPANY_IDENTITY.ceo}
                </p>
                <p className="text-ui-sm text-[var(--ink-muted)]">
                  Founder &amp; Chief Executive Officer
                </p>
              </div>
              <div className="py-6 sm:px-6 space-y-1">
                <p className="text-ui-sm font-semibold text-[var(--accent)]">Mandate</p>
                <p className="font-display text-body font-semibold text-[var(--ink)]">
                  {COMPANY_IDENTITY.positioning}
                </p>
                <p className="text-ui-sm text-[var(--ink-muted)]">
                  {COMPANY_IDENTITY.market} · {COMPANY_IDENTITY.edition}
                </p>
              </div>
              <div className="py-6 sm:px-6 space-y-1">
                <p className="text-ui-sm font-semibold text-[var(--accent)]">Tangison Group</p>
                <p className="font-display text-body font-semibold text-[var(--ink)]">
                  Sister Company · Tangison
                </p>
                <p className="text-ui-sm text-[var(--ink-muted)]">
                  {COMPANY_IDENTITY.parentReg} · Mendozer partner
                </p>
              </div>
              <div className="py-6 sm:pl-6 space-y-1">
                <p className="text-ui-sm font-semibold text-[var(--accent)]">Direct Contact</p>
                <p className="font-display text-body font-semibold text-[var(--ink)] tabular">
                  {SITE_CONTACT.phoneDisplay}
                </p>
                <p className="text-ui-sm text-[var(--ink-muted)] break-all">{SITE_CONTACT.email}</p>
              </div>
            </div>
          </ScrollCraftBand>

          <ScrollCraftBand className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-heading font-semibold text-[var(--ink)] max-w-[18ch]">
                AI-first precision for physical project delivery.
              </h2>
              <p className="text-body font-semibold text-[var(--accent)] max-w-[30ch]">
                {COMPANY_IDENTITY.promise}
              </p>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-4 max-w-[56ch]">
                <p className="text-body text-[var(--ink)]">
                  Tuppaman is an AI-first independent, multidisciplinary project management and delivery firm operating nationwide across Namibia. We represent investors, developers, businesses, and institutions throughout the full lifecycle, combining predictive planning intelligence with disciplined field governance.
                </p>
                <p className="text-body text-[var(--ink-muted)]">
                  {COMPANY_IDENTITY.aiStatement} Tuppaman does not replace engineers, architects, quantity surveyors, or contractors; we govern them as your single accountable client representative.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-5 border-t border-[var(--border)]">
                <div className="space-y-1.5">
                  <p className="text-ui-sm font-semibold text-[var(--accent)]">Vision</p>
                  <p className="text-body text-[var(--ink)]">
                    {COMPANY_DIRECTION.vision}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <p className="text-ui-sm font-semibold text-[var(--accent)]">Mission</p>
                  <p className="text-body text-[var(--ink)]">
                    {COMPANY_DIRECTION.mission}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 border-t border-[var(--border)]">
                {AI_DELIVERY_PILLARS.map((item) => (
                  <div key={item.code} className="space-y-1.5">
                    <span className="text-ui-sm font-semibold text-[var(--accent)] tabular">
                      {item.code}
                    </span>
                    <h3 className="font-display text-ui-sm font-semibold text-[var(--ink)]">
                      {item.title}
                    </h3>
                    <p className="text-ui-sm text-[var(--ink-muted)]">{item.detail}</p>
                  </div>
                ))}
              </div>

              <div className="pt-5 border-t border-[var(--border)] space-y-2">
                <p className="text-ui-sm font-semibold text-[var(--accent)]">
                  Values that hold under pressure
                </p>
                <p className="text-body text-[var(--ink)]">
                  {CORE_VALUES.join(" · ")}
                </p>
              </div>
            </div>
          </ScrollCraftBand>
        </div>
      </section>

      <section
        id="partnership"
        className="scroll-mt-24 section-pad relative overflow-hidden bg-[var(--surface-dark)] text-[var(--on-dark)] border-t border-[var(--border-dark)]"
      >
        <img
          src="/images/tangison_energy.jpg"
          alt=""
          aria-hidden="true"
          className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[var(--surface-dark)]/92 via-[var(--surface-dark)]/85 to-[var(--surface-dark)]/94"
        />

        <ScrollCraftBand className="relative z-10 wrap space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[var(--border-dark)]">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <TuppamanLogo tone="dark" size="sm" />
                <span aria-hidden="true" className="text-[var(--accent-on-dark)] font-semibold">×</span>
                <TangisonLogo tone="dark" size="sm" />
                <span aria-hidden="true" className="text-[var(--accent-on-dark)] font-semibold">×</span>
                <MendozerLogo tone="dark" size="sm" />
              </div>
              <h2 className="text-heading font-semibold text-[var(--on-dark)] max-w-[24ch]">
                Sister company to Tangison Technologies.
              </h2>
              <p className="text-body text-[var(--on-dark-muted)] max-w-[56ch]">
                {STRATEGIC_ALLIANCE_STATEMENT}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {STRATEGIC_PARTNERS.map((partner) => (
              <article
                key={partner.id}
                className="rounded-[var(--radius-md)] border border-[var(--border-dark)] bg-[var(--surface-dark)]/75 backdrop-blur-md p-7 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4 border-b border-[var(--border-dark)] pb-4">
                    {partner.id === "tangison" ? (
                      <TangisonLogo tone="dark" size="md" />
                    ) : (
                      <MendozerLogo tone="dark" size="md" />
                    )}
                    <span className="text-ui-sm font-medium text-[var(--accent-on-dark)]">
                      {partner.role}
                    </span>
                  </div>

                  <h3 className="font-display text-heading font-semibold text-[var(--on-dark)]">
                    {partner.name}
                  </h3>
                  <p className="text-body text-[var(--on-dark-muted)]">
                    {partner.summary}
                  </p>

                  <ul className="space-y-2 pt-3 border-t border-[var(--border-dark)] text-ui-sm text-[var(--on-dark)]">
                    {partner.capabilities.map((cap) => (
                      <li key={cap} className="flex items-baseline gap-2">
                        <span className="text-[var(--accent-on-dark)] font-semibold" aria-hidden="true">/</span>
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <a
                    href={partner.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--ink)] transition-[background-color,color] duration-200 hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)]"
                  >
                    <span>Visit {partner.name}</span>
                    <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </ScrollCraftBand>
      </section>

      <section className="section-pad border-t border-[var(--border)]">
        <ScrollCraftBand className="wrap space-y-10">
          <h2 className="text-heading font-semibold text-[var(--ink)]">
            Organised to deliver.
          </h2>

          <div className="columns-1 sm:columns-2 gap-8 space-y-8">
            {BUSINESS_DIVISIONS.map((div) => (
              <div
                key={div.code}
                className="break-inside-avoid rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-4"
              >
                <div className="space-y-1">
                  <span className="text-ui-sm font-semibold tabular text-[var(--accent)]">
                    {div.code}
                  </span>
                  <h3 className="font-display text-body font-semibold text-[var(--ink)]">
                    {div.name}
                  </h3>
                  <p className="text-ui-sm text-[var(--ink-muted)]">
                    {div.focus}
                  </p>
                </div>
                <ul className="space-y-2 pt-3 border-t border-[var(--border)] text-ui-sm text-[var(--ink-muted)]">
                  {div.functions.map((fn) => (
                    <li key={fn} className="flex items-baseline gap-2">
                      <span className="text-[var(--accent)] font-semibold" aria-hidden="true">/</span>
                      <span>{fn}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ScrollCraftBand>
      </section>

      <section className="section-pad bg-[var(--surface)]/55 border-t border-[var(--border)]">
        <ScrollCraftBand className="wrap space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h2 className="text-heading font-semibold text-[var(--ink)]">
              Seven capabilities. Eight sectors.
            </h2>
            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/brand"
                className="inline-flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/35 underline-offset-4 transition-[color] duration-200 hover:text-[var(--ink)] whitespace-nowrap shrink-0"
              >
                <span>Email &amp; Brand Kit</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--accent)] whitespace-nowrap shrink-0"
              >
                <span>Services &amp; packages</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-6 space-y-4 border-t border-[var(--border)] pt-5">
              <p className="text-ui-sm font-semibold text-[var(--accent)]">
                End-to-End Project Management
              </p>
              <ul className="divide-y divide-[var(--border)]">
                {SERVICE_LINES.map((s) => (
                  <li key={s.id} className="py-3 flex items-baseline justify-between gap-4">
                    <span className="font-display text-ui-sm font-semibold text-[var(--ink)]">
                      <span className="text-[var(--accent)] tabular mr-2">{s.step}</span>
                      {s.title}
                    </span>
                    <span className="text-ui-sm text-[var(--ink-muted)] text-right hidden sm:inline">
                      {s.purpose}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-8 border-t border-[var(--border)] pt-5">
              <div className="space-y-3">
                <p className="text-ui-sm font-semibold text-[var(--accent)]">
                  Concept to Completion
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-ui-sm text-[var(--ink)]">
                  {CONCEPT_PHASES.map((phase) => (
                    <div key={phase.step} className="flex items-baseline gap-2">
                      <span className="text-[var(--accent)] font-semibold tabular">
                        {phase.step}
                      </span>
                      <span>{phase.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[var(--border)] space-y-3">
                <p className="text-ui-sm font-semibold text-[var(--accent)]">
                  Sectors We Serve Across Namibia
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-ui-sm">
                  {SECTORS.map((sec) => (
                    <Link
                      key={sec.id}
                      href={`/project-management#${sec.id}`}
                      className="text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-150 hover:text-[var(--accent)]"
                    >
                      {sec.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </ScrollCraftBand>
      </section>

      <section className="section-pad border-t border-[var(--border)]">
        <ScrollCraftBand className="wrap grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <h2 className="text-heading font-semibold text-[var(--ink)] max-w-[18ch]">
              Your interests come first.
            </h2>

            <div className="space-y-4">
              {GOVERNANCE_PILLARS.map((pillar) => (
                <div key={pillar.title} className="space-y-0.5">
                  <p className="font-display text-ui-sm font-semibold text-[var(--accent)]">
                    {pillar.title}
                  </p>
                  <p className="text-body text-[var(--ink-muted)] max-w-[42ch]">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-ui-sm text-[var(--ink-muted)] max-w-[42ch]">
              BIPA, NamRA, and SSC compliance aligned with clear client expenditure gates.
            </p>

            <div className="no-print pt-1">
              <a
                href={COMPANY_IDENTITY.capabilityStatementPdf}
                download="Tuppaman_Company_Profile_Capability_Statement_2027.pdf"
                className="inline-flex items-center gap-2 text-ui-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/35 underline-offset-4 transition-[color] duration-200 hover:text-[var(--ink)]"
              >
                <Download className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Download {COMPANY_IDENTITY.edition} Capability Statement (PDF)</span>
              </a>
            </div>
          </div>

          <ul className="lg:col-span-7 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {INDEPENDENCE_COMMITMENTS.map((commitment) => (
              <li
                key={commitment}
                className="py-3.5 flex items-baseline gap-3 text-body text-[var(--ink)]"
              >
                <span className="text-[var(--accent)] font-semibold shrink-0" aria-hidden="true">/</span>
                <span>{commitment}</span>
              </li>
            ))}
          </ul>
        </ScrollCraftBand>
      </section>

      <ClosingSection />
    </>
  );
}
