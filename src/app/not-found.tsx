import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { SITE_CONTACT } from "@/data/tuppaman";
import { SubpageHero } from "@/components/SubpageHero";

const POPULAR_DESTINATIONS = [
  { href: "/services", label: "Services & Packages", note: "Seven capabilities and starting N$ fee guides" },
  { href: "/project-management", label: "Eight Delivery Industries", note: "Sector scope across Namibia" },
  { href: "/about", label: "Company Profile & PDF", note: "Governance, Tangison alliance, capability statement" },
  { href: "/contact", label: "Project Readiness Brief", note: "Submit a scope enquiry or book a discovery call" },
] as const;

export default function NotFound() {
  return (
    <>
      <SubpageHero
        title="Page not found."
        description="The address you opened does not exist on this site. Choose a destination below or contact our project desk directly."
        maxTitleWidthClass="max-w-[14ch]"
        action={
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3.5 text-ui-sm font-semibold text-[var(--on-dark)] transition-[background-color] duration-200 hover:bg-[var(--accent)] whitespace-nowrap shrink-0"
          >
            <span>Back to home</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        }
      />

      <section className="section-pad">
        <div className="wrap space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {POPULAR_DESTINATIONS.map((dest) => (
              <Link
                key={dest.href}
                href={dest.href}
                className="group rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface-elevated)] p-6 space-y-2 transition-[border-color] duration-150 hover:border-[var(--ink)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-body font-semibold text-[var(--ink)] group-hover:text-[var(--accent)]">
                    {dest.label}
                  </p>
                  <ArrowUpRight className="w-4 h-4 text-[var(--ink-muted)] shrink-0" aria-hidden="true" />
                </div>
                <p className="text-ui-sm text-[var(--ink-muted)]">{dest.note}</p>
              </Link>
            ))}
          </div>

          <div className="pt-6 border-t border-[var(--border)] flex flex-wrap items-center gap-6 text-ui-sm text-[var(--ink-muted)]">
            <span>Direct support:</span>
            <a
              href={`mailto:${SITE_CONTACT.email}`}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
            >
              <Mail className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{SITE_CONTACT.email}</span>
            </a>
            <a
              href={SITE_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] tabular hover:text-[var(--accent)]"
            >
              <Phone className="w-4 h-4 text-[var(--accent)]" aria-hidden="true" />
              <span>{SITE_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
