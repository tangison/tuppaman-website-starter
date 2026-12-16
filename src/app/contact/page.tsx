import type { Metadata } from "next";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SITE_CONTACT } from "@/data/tuppaman";
import { SubpageHero } from "@/components/SubpageHero";
import { ScrollCraftBand } from "@/components/ScrollCraftBand";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { EnquiryForm } from "@/components/EnquiryProvider";

export const metadata: Metadata = {
  title: "Contact & Assessment",
  description:
    "Start a project readiness brief or reach Tuppaman directly at contact@tpm.tangison.com anywhere in Namibia.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <SubpageHero
        title="Start your project."
        description="Submit a brief directly to contact@tpm.tangison.com or reach our delivery leadership across Namibia."
        maxTitleWidthClass="max-w-[14ch]"
        backgroundImage="/images/tangison_energy.jpg"
        backgroundAlt="Solar power and utility engineering development across Namibia"
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Contact & Assessment"
        currentPath="/contact"
      />

      <section className="section-pad">
        <div className="wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <ScrollCraftBand className="border-t border-[var(--border)] pt-6 space-y-6">
                <h2 className="text-heading font-semibold text-[var(--ink)]">
                  Speak with Tuppaman.
                </h2>

                <div className="space-y-6 border-t border-[var(--border)] pt-6">
                  <div className="space-y-1.5">
                    <p className="text-ui-sm font-semibold text-[var(--accent)]">Official Email</p>
                    <a
                      href={`mailto:${SITE_CONTACT.email}`}
                      className="inline-flex items-center gap-2 text-body font-medium text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--accent)] break-all"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{SITE_CONTACT.email}</span>
                    </a>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-ui-sm font-semibold text-[var(--accent)]">Phone</p>
                    <a
                      href={SITE_CONTACT.phoneHref}
                      className="inline-flex items-center gap-2 text-body font-medium text-[var(--ink)] tabular underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--accent)]"
                    >
                      <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>{SITE_CONTACT.phoneDisplay}</span>
                    </a>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-ui-sm font-semibold text-[var(--accent)]">WhatsApp</p>
                    <a
                      href={SITE_CONTACT.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-body font-medium text-[var(--ink)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--accent)]"
                    >
                      <span>Message on WhatsApp</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="space-y-1.5 pt-2 border-t border-[var(--border)]">
                    <p className="text-ui-sm font-semibold text-[var(--accent)]">Operating footprint</p>
                    <p className="text-body text-[var(--ink-muted)]">
                      {SITE_CONTACT.baseRegion}, nationwide
                    </p>
                  </div>
                </div>
              </ScrollCraftBand>
            </div>

            <div className="lg:col-span-7">
              <ScrollCraftBand variant="rule">
                <h2 className="text-heading font-semibold text-[var(--ink)] mb-2">
                  Tell us what you are planning.
                </h2>
                <p className="text-body text-[var(--ink-muted)] mb-6">
                  Answer the readiness questions below to see a recommended entry appointment and send your brief to {SITE_CONTACT.email}.
                </p>
                <EnquiryForm initialMode="assessment" />
              </ScrollCraftBand>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
