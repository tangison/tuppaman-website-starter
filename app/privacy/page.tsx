import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Privacy | Tuppaman",
  description: "Privacy notice for the Tuppaman website and inquiry form.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="Privacy notice"
        intro="This notice explains how Tuppaman handles inquiry data. It will be replaced by a legally reviewed version before production launch."
      />

      <section className="surface-bone py-[80px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[760px] mx-auto space-y-10">
          <Reveal>
            <p className="eyebrow">Status</p>
            <p className="text-muted text-[15px] leading-[1.7]">
              This is a working draft. It will be replaced by a legally reviewed notice once Tuppaman supplies the verified recipient, retention schedule and jurisdiction. No jurisdiction-specific claims are made here.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              What we collect
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              The inquiry form collects your name, organisation, email address, phone number (if supplied), inquiry type and message. The form also records your consent to this notice at the time of submission.
            </p>
            <p className="mt-3 text-muted text-[15px] leading-[1.7]">
              The form includes a hidden honeypot field used to filter automated submissions. The honeypot field is not visible to people using the form and is not personal data.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Why we collect it
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              Inquiry data is collected only to respond to a tender, partnership, technology, research or other inquiry you have started. Submitting the form does not create a contract, tender award or procurement obligation.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Where it goes
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              This build does not connect a live mail provider or CRM destination. Submissions are acknowledged locally so the form behaviour can be tested end to end. Once a verified recipient is configured, this section will name the recipient, the jurisdiction in which the data is stored, and the contractual basis for processing.
            </p>
            <p className="mt-3 text-muted text-[15px] leading-[1.7]">
              Do not submit sensitive personal data through the inquiry form until the routing is verified.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              How long we keep it
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              The retention schedule will be set once the verified recipient and the underlying service provider are confirmed. Until then, no inquiry data is stored by this build beyond the immediate request and response cycle.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Service providers
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              The list of service providers, hosting platforms, analytics tools (if any) and CRM systems (if any) will be named here once the production stack is confirmed. This build does not embed analytics, advertising trackers or third-party form providers.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Your rights
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              You can ask to access, correct or delete inquiry data you have submitted by contacting Tuppaman once a verified contact route is published. The specific rights available to you depend on the jurisdiction in which the data is processed, which will be named here once confirmed.
            </p>
          </Reveal>

          <Reveal>
            <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1.05] text-ink text-[22px]">
              Contact
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.7]">
              Verified contact details, including a privacy contact route and the legal entity name, will appear here once supplied. Until then, the{" "}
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
