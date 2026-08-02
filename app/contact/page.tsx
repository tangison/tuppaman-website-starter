import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Tuppaman",
  description: "Tender and partnership inquiries for Tuppaman.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tender & partnership inquiries"
        title={
          <>
            Build the next
            <br />
            operating system.
          </>
        }
        intro="Tell us what needs to work. We will bring the structure, tools and precision. Verified contact details will appear here once supplied."
      />

      <section className="surface-bone py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto grid lg:grid-cols-[1.3fr_0.7fr] gap-10">
          <Reveal>
            <p className="eyebrow">Inquiry form</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink mb-8"
              style={{ fontSize: "clamp(28px,3vw,44px)" }}
            >
              Tell us what needs to work.
            </h2>
            <ContactForm />
          </Reveal>

          <Reveal className="space-y-8" delay={120}>
            <div className="surface-paper border border-line-light p-6">
              <p className="eyebrow">Routing</p>
              <h3 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1] text-ink text-[20px]">
                Where this inquiry goes
              </h3>
              <p className="mt-4 text-muted text-[14px] leading-[1.65]">
                This build does not connect a live mail provider or CRM destination. Submissions are acknowledged locally so the form behaviour can be tested end to end. Once a verified recipient is configured, this form will route to it.
              </p>
              <p className="mt-4 text-muted text-[14px] leading-[1.65]">
                Do not submit sensitive personal data through this form until the inquiry routing is verified.
              </p>
            </div>

            <div className="surface-paper border border-line-light p-6">
              <p className="eyebrow">Inquiry types</p>
              <h3 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1] text-ink text-[20px]">
                What to pick
              </h3>
              <ul className="mt-4 space-y-3 text-[14px] leading-[1.55] text-muted">
                <li>
                  <strong className="text-ink">Tender inquiry.</strong> Use this when you have a public or private tender conversation in mind.
                </li>
                <li>
                  <strong className="text-ink">Partnership.</strong> Use this for implementation, delivery or operating partnerships.
                </li>
                <li>
                  <strong className="text-ink">Technology consultation.</strong> Use this for systems, sensing and operational software conversations.
                </li>
                <li>
                  <strong className="text-ink">Research collaboration.</strong> Use this for applied research, prototyping and field testing.
                </li>
                <li>
                  <strong className="text-ink">Other.</strong> Use this if none of the above fit.
                </li>
              </ul>
            </div>

            <div className="surface-paper border border-line-light p-6">
              <p className="eyebrow">Contact details</p>
              <h3 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1] text-ink text-[20px]">
                Verified details pending
              </h3>
              <p className="mt-4 text-muted text-[14px] leading-[1.65]">
                Phone, email, address and registered entity name will appear here once supplied and verified. Tuppaman does not publish invented contact information.
              </p>
              <p className="mt-4 text-muted text-[14px] leading-[1.65]">
                Legal entity name, registration number, BIPA and NamRA status, and physical location remain pending until evidence is supplied.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
