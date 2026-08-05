import type { Metadata } from "next";
import Image from "next/image";
import { capabilities } from "@/lib/capabilities";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { TextLink } from "@/components/TextLink";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Solutions | Tuppaman",
  description: "Tuppaman capabilities across agriculture, technology and delivery.",
  alternates: { canonical: "/solutions" },
};

const engagementSteps = [
  {
    number: "01",
    title: "Define",
    body: "Frame the question, the operating context and the constraint. A clear definition prevents a solution from solving the wrong problem.",
  },
  {
    number: "02",
    title: "Design",
    body: "Select the systems, hardware and process that fit the context. Design choices are made against real conditions, not an idealised brief.",
  },
  {
    number: "03",
    title: "Deliver",
    body: "Implement, install or fabricate with documentation and handover. Delivery includes the operator, not only the equipment.",
  },
  {
    number: "04",
    title: "Support",
    body: "Operate alongside the partner until the system is self-sustaining. Support is the closing loop that turns delivery into capability.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <PageHeader
        eyebrow="One operating system"
        title={
          <>
            Seven capabilities.
            <br />
            One standard.
          </>
        }
        intro="Tuppaman's capabilities are built to operate together. Each one is a discipline in its own right, and each one becomes stronger when it is connected to the others."
      />

      <section className="surface-bone py-[120px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="max-w-[820px] mb-16">
            <p className="eyebrow">Capability system</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-ink"
              style={{ fontSize: "clamp(36px,4.5vw,64px)" }}
            >
              Find the capability that matches the question.
            </h2>
            <p className="mt-6 text-muted text-[17px] leading-[1.65] max-w-[620px]">
              Each capability has its own page, with the framing, hardware layer and inquiry path it deserves. They are not interchangeable cards. Pick the one that matches the conversation you need to have.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-line-light">
            {capabilities.map((capability, index) => (
              <Reveal
                key={capability.slug}
                href={`/solutions/${capability.slug}`}
                aria-label={`Read the ${capability.title} capability`}
                className="group surface-bone p-8 md:p-10 flex flex-col md:flex-row gap-8 items-start hover:bg-paper transition-colors"
              >
                <div className="flex-shrink-0 w-16 h-16 flex items-center justify-center surface-ink">
                  <Image
                    src={capability.icon}
                    alt=""
                    width={32}
                    height={32}
                    aria-hidden="true"
                    className="w-8 h-8"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline gap-3">
                    <span className="text-bronze-deep text-[12px] font-bold tracking-[0.2em] tabular">{capability.index}</span>
                    <h3
                      className="font-display font-bold uppercase tracking-[-0.04em] leading-[1] text-ink"
                      style={{ fontSize: "clamp(24px,2.4vw,32px)" }}
                    >
                      {capability.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-muted text-[16px] leading-[1.6] max-w-[520px]">{capability.lead}</p>
                  <span className="text-link mt-6 inline-flex">
                    <span>Read the capability</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </div>
                <Image
                  src={capability.heroObject}
                  alt={capability.hardware[0]?.alt ?? `Conceptual ${capability.title} hardware`}
                  width={320}
                  height={240}
                  className="hidden lg:block w-[200px] h-[160px] object-contain opacity-70 group-hover:opacity-100 transition-opacity"
                />
              </Reveal>
            ))}
          </div>
          <p className="sr-only">There are {capabilities.length} capabilities in total.</p>
        </div>
      </section>

      <section className="surface-charcoal py-[120px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="max-w-[820px] mb-16">
            <p className="eyebrow">Engagement model</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-bone"
              style={{ fontSize: "clamp(36px,4.5vw,64px)" }}
            >
              Define. Design. Deliver. Support.
            </h2>
            <p className="mt-6 text-bone/80 text-[17px] leading-[1.65] max-w-[560px]">
              The engagement model is the same across every capability. It is the loop that keeps a project from drifting between departments.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-line-dark">
            {engagementSteps.map((step) => (
              <Reveal key={step.number} className="p-6 min-h-[240px] border-r border-b border-line-dark flex flex-col">
                <span className="text-bronze text-[11px] font-bold tracking-[0.2em] tabular">{step.number}</span>
                <h3 className="mt-3 font-display font-bold uppercase text-[24px] leading-[1] tracking-[-0.04em] text-bone">
                  {step.title}
                </h3>
                <p className="mt-4 text-bone/70 text-[15px] leading-[1.55]">{step.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABanner
        eyebrow="Tender & partnership inquiries"
        title={
          <>
            Bring us a real
            <br />
            operating question.
          </>
        }
        body="Pick the capability that fits, then start an inquiry. We will match the conversation to the actual need."
        background="/assets/webp/images/contact-operations-yard.webp"
        backgroundAlt="Conceptual agricultural operations yard before dawn"
        ctaLabel="Start an inquiry"
        ctaHref="/contact"
      />
    </>
  );
}
