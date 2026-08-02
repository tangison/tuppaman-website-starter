import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { capabilities } from "@/lib/capabilities";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sitemap | Tuppaman",
  description: "A human-readable directory of every public route on the Tuppaman website.",
  alternates: { canonical: "/sitemap" },
};

const groups: { label: string; routes: { label: string; href: string; description: string }[] }[] = [
  {
    label: "Primary",
    routes: [
      { label: "Home", href: "/", description: "Brand, proof, capability overview and primary conversion." },
      { label: "About", href: "/about", description: "Brand story, operating philosophy and verified company background." },
      { label: "Solutions", href: "/solutions", description: "Overview of seven service capabilities." },
      { label: "Technology", href: "/technology", description: "Agricultural systems, aquaponics, sensors and CRM/ERP positioning." },
      { label: "Insights", href: "/insights", description: "Editorial index, empty state until real articles exist." },
      { label: "Contact", href: "/contact", description: "Tender and partnership inquiry." },
    ],
  },
  {
    label: "Capabilities",
    routes: capabilities.map((capability) => ({
      label: capability.title,
      href: `/solutions/${capability.slug}`,
      description: capability.lead,
    })),
  },
  {
    label: "Brand and legal",
    routes: [
      { label: "Brand", href: "/brand", description: "Public brand system and approved downloads." },
      { label: "Privacy", href: "/privacy", description: "Privacy notice, pending legal review." },
      { label: "Terms", href: "/terms", description: "Website terms and inquiry disclaimer." },
    ],
  },
  {
    label: "System",
    routes: [
      { label: "Sitemap (this page)", href: "/sitemap", description: "Human-readable route directory." },
      { label: "sitemap.xml", href: "/sitemap.xml", description: "Machine-readable route list." },
      { label: "robots.txt", href: "/robots.txt", description: "Search-engine controls." },
    ],
  },
];

export default function SitemapPage() {
  return (
    <>
      <PageHeader
        eyebrow="System"
        title="Sitemap"
        intro="Every public route on the Tuppaman website, grouped by purpose. Use this to navigate, or to verify the site structure."
      />

      <section className="surface-bone py-[80px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1100px] mx-auto space-y-16">
          {groups.map((group) => (
            <Reveal key={group.label} as="div">
              <p className="eyebrow">{group.label}</p>
              <h2
                className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink mb-8"
                style={{ fontSize: "clamp(28px,3vw,44px)" }}
              >
                {group.label}
              </h2>
              <ul className="border-t border-line-light">
                {group.routes.map((route) => (
                  <li key={route.href} className="border-b border-line-light">
                    <Link
                      href={route.href}
                      className="group grid md:grid-cols-[1fr_2fr] gap-2 md:gap-8 py-5 hover:bg-paper transition-colors px-2 -mx-2 min-h-[24px]"
                    >
                      <span className="font-display font-bold uppercase tracking-[-0.02em] text-ink text-[18px] group-hover:text-bronze transition-colors">
                        {route.label}
                      </span>
                      <span className="text-muted text-[14px] leading-[1.55] self-center">
                        <span className="block">{route.description}</span>
                        <span className="block text-[12px] text-muted mt-1">{route.href}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}

          <Reveal className="surface-paper border border-line-light p-6">
            <p className="eyebrow">Site configuration</p>
            <p className="text-muted text-[14px] leading-[1.65]">
              This build is set to <code className="text-ink">noindex, nofollow</code> until production launch authority and verified content are supplied. The {site.nav.length} primary routes, {capabilities.length} capability detail pages, brand, legal, insights and system routes are all implemented.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
