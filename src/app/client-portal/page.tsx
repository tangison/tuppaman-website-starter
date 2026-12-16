import type { Metadata } from "next";
import Link from "next/link";
import { Activity, ArrowUpRight, Camera, CheckCircle2, FolderCheck } from "lucide-react";
import { SubpageHero } from "@/components/SubpageHero";
import { ScrollCraftBand } from "@/components/ScrollCraftBand";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HeroEnquiryButton } from "@/components/HeroEnquiryButton";

export const metadata: Metadata = {
  title: "Client Portal · Coming Soon",
  description:
    "The Tuppaman Client Portal is coming soon with AI-first live budgets, timelines, site logs, and approvals.",
  alternates: {
    canonical: "/client-portal",
  },
};

const PORTAL_CAPABILITIES = [
  {
    title: "Approved budget & forecast cost",
    note: "Live cost tracking against baseline.",
    status: "Active in weekly packs",
    icon: CheckCircle2,
    toneClass: "text-[var(--semantic-success)]",
  },
  {
    title: "AI schedule risk alerts",
    note: "Early critical-path slippage forecasting.",
    status: "Predictive model",
    icon: Activity,
    toneClass: "text-[var(--semantic-info)]",
  },
  {
    title: "Weekly photographic site log",
    note: "Timestamped inspection visual records.",
    status: "Site documentation",
    icon: Camera,
    toneClass: "text-[var(--accent)]",
  },
  {
    title: "Decisions, risks & closeout files",
    note: "Signed approvals and handover archive.",
    status: "Audit archive",
    icon: FolderCheck,
    toneClass: "text-[var(--ink)]",
  },
] as const;

export default function ClientPortalPage() {
  return (
    <>
      <SubpageHero
        title="Client Portal. Coming soon."
        description="Online AI-assisted project visibility for budgets, timelines, site logs, and approvals."
        maxTitleWidthClass="max-w-[16ch]"
        backgroundImage="/images/tangison_technology_1797161802441.jpg"
        backgroundAlt="Enterprise ICT and automated project control telemetry workstation"
        action={
          <HeroEnquiryButton
            label="Notify me at launch"
            sector="End-to-End Project Management"
            tone="accent"
          />
        }
      />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }]}
        currentLabel="Client Portal"
        currentPath="/client-portal"
      />

      <section className="section-pad">
        <div className="wrap">
          <ScrollCraftBand className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <h2 className="lg:col-span-6 text-heading font-semibold text-[var(--ink)] max-w-[18ch]">
                Live visibility at every stage.
              </h2>
              <p className="lg:col-span-6 text-body text-[var(--ink-muted)] max-w-[42ch]">
                Self-service access opens soon. Active clients receive weekly executive packs directly via contact@tpm.tangison.com.
              </p>
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-y border-[var(--border)] divide-y sm:divide-y-0 sm:divide-x divide-[var(--border)]">
              {PORTAL_CAPABILITIES.map((item) => {
                const Icon = item.icon;
                return (
                  <li
                    key={item.title}
                    className="py-6 sm:px-5 first:sm:pl-0 last:sm:pr-0 space-y-2"
                  >
                    <p className={`inline-flex items-center gap-1.5 text-ui-sm font-semibold ${item.toneClass}`}>
                      <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />
                      <span>{item.status}</span>
                    </p>
                    <p className="font-display text-body font-semibold text-[var(--ink)]">
                      {item.title}
                    </p>
                    <p className="text-ui-sm text-[var(--ink-muted)]">
                      {item.note}
                    </p>
                  </li>
                );
              })}
            </ul>

            <div className="flex flex-wrap items-center gap-6">
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-ui-sm font-semibold text-[var(--accent)] underline decoration-[var(--accent)]/35 underline-offset-4 transition-[color] duration-200 hover:text-[var(--ink)]"
              >
                <span>View company profile</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
              <Link
                href="/brand"
                className="inline-flex items-center gap-1.5 text-ui-sm font-medium text-[var(--ink-muted)] underline decoration-[var(--border)] underline-offset-4 transition-[color] duration-200 hover:text-[var(--ink)]"
              >
                <span>tpm.tangison.com Email Kit</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </ScrollCraftBand>
        </div>
      </section>
    </>
  );
}
