import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Terms | Tuppaman",
  description: "Website terms and inquiry disclaimer for Tuppaman.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Terms"
        title="Terms and inquiry disclaimer"
        intro="These terms will be replaced by a legally reviewed version before production launch. They set the working expectations for this website and the inquiry form."
      />

      <section className="surface-bone py-[80px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[760px] mx-auto space-y-10">
          <Reveal>
            <p className="eyebrow">Status</p>
            <p className="text-muted text-[15px] leading-[1.7]">
              This is a working draft. It will be replaced by a legally reviewed version once Tuppaman confirms the legal entity name, registered jurisdiction and procurement terms. No jurisdiction-specific claims are made here.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Use of this website
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              This website is a company marketing site for Tuppaman. It is not an e-commerce store, a tender portal, a live farm-management product, or a customer dashboard. It explains capabilities and routes serious inquiry conversations.
            </p>
            <p className="mt-3 text-muted text-[15px] leading-[1.7]">
              Capability descriptions are positioning language. They are not claims of deployed products, registered compliance, operational results or signed partnerships unless explicitly stated and verified on this page.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Inquiry disclaimer
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              Submitting the inquiry form does not create a contract, a tender award, a procurement obligation, a partnership agreement or any commitment on the part of Tuppaman. It opens a conversation. Any subsequent commitment is made only through a separate written agreement signed by an authorised representative of Tuppaman.
            </p>
            <p className="mt-3 text-muted text-[15px] leading-[1.7]">
              Tender-ready language is not used on this site until registration, compliance and operational evidence is supplied and verified. Until then, the language stays at inquiry and partnership.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              No live product or data feed
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              The Technology and Agricultural Technology pages position CRM, ERP and operational software as capabilities, not as a live product. The site does not simulate a live data feed, customer dashboard or farm-management system. Any diagrams or cutouts are illustrative and are not evidence of deployed systems.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Imagery and identity
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              The Tuppaman logo is supplied and used unchanged. The current logo package is derived from a screenshot and is not a claim of an official editable SVG. Transparent object cutouts and wolf imagery are illustrative assets, not evidence of Tuppaman ownership, facilities, staff or deployed equipment. The approved CEO portrait is an identity-preserving derivative and remains a production candidate until final client approval.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Third-party links
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              Where this site links to third-party sites, such as the Tangison Studio credit, those sites are governed by their own terms. Tuppaman is not responsible for the content or practices of third-party sites.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Changes
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              These terms will be updated as the legal entity, contact details, registered compliance and inquiry routing are confirmed. Material changes will be reflected on this page before the production launch.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Contact
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              Verified contact details, including the legal entity name and registered address, will appear here once supplied. Until then, the{" "}
              <a href="/contact" className="underline underline-offset-4 hover:text-bronze">
                Contact page
              </a>{" "}
              is the active inquiry route.
            </p>
          </Reveal>

          <Reveal>
            <p className="text-muted text-[13px] italic">Last updated: pending legal review.</p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
