import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/TextLink";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "About | Tuppaman",
  description: "The thinking behind Tuppaman's operating approach.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    number: "01",
    title: "Observe",
    body: "Read the land, the water and the operating reality before prescribing a solution. Most failures start with assumptions carried over from a different context.",
  },
  {
    number: "02",
    title: "Engineer",
    body: "Convert observation into systems. Hardware, software and process are designed together so that each layer can survive the conditions the others create.",
  },
  {
    number: "03",
    title: "Test",
    body: "Prototype against real material and real conditions. A design that has not been tested in the field is a hypothesis, not a deliverable.",
  },
  {
    number: "04",
    title: "Deliver",
    body: "Ship something an operator can run. Documentation, training and support are part of the deliverable, not optional extras added at the end.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Tuppaman"
        title={
          <>
            Instinct is
            <br />a discipline.
          </>
        }
        intro="Tuppaman is a Namibian agribusiness and technology company operating where agricultural discipline, engineered systems and practical delivery meet."
      />

      <section className="surface-bone py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-12 items-center">
          <Reveal className="relative min-h-[460px] md:min-h-[560px]">
            <Image
              src="/assets/webp/images/brand-story-wolf-portrait.webp"
              alt="Conceptual wolf portrait used as an editorial brand image"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover"
            />
          </Reveal>
          <Reveal className="max-w-[640px]">
            <p className="eyebrow">Operating philosophy</p>
            <h2 className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-ink text-[clamp(36px,4vw,64px)]">
              Agriculture, technology and execution in one operating model.
            </h2>
            <p className="mt-7 mb-5 text-muted text-[17px] leading-[1.65]">
              Tuppaman is built around the idea that instinct and precision are not opposites. Instinct, the kind earned through observation, is what tells you which signals matter. Precision is what lets you act on them.
            </p>
            <p className="mb-5 text-muted text-[17px] leading-[1.65]">
              The Namibian context shapes every decision. Soils are variable, rainfall is uneven, water is the constraint, and distances between sites are real. A system that works in a temperate climate with reliable rainfall will not survive here by being copied across.
            </p>
            <p className="text-muted text-[17px] leading-[1.65]">
              That is why the operating model is built around capabilities that hold together: agriculture that knows the land, manufacturing that respects material, technology that survives the site, research that is built to be used, advisory that leaves the team stronger, and supply that holds a specification.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="surface-charcoal py-[120px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="max-w-[820px] mb-16">
            <p className="eyebrow">How we work</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-bone"
              style={{ fontSize: "clamp(40px,5vw,72px)" }}
            >
              Four principles. One loop.
            </h2>
            <p className="mt-6 text-bone/80 text-[17px] leading-[1.65] max-w-[560px]">
              Every capability at Tuppaman runs through the same loop. It is not a methodology slide. It is the discipline that keeps instinct honest.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-line-dark">
            {principles.map((principle) => (
              <Reveal
                key={principle.number}
                className="p-6 min-h-[240px] border-r border-b border-line-dark flex flex-col"
              >
                <span className="text-bronze text-[11px] font-bold tracking-[0.2em] tabular">{principle.number}</span>
                <h3 className="mt-3 font-display font-bold uppercase text-[26px] leading-[1] tracking-[-0.04em] text-bone">
                  {principle.title}
                </h3>
                <p className="mt-4 text-bone/70 text-[15px] leading-[1.55]">{principle.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-paper py-[120px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-[1fr_1fr] gap-12 items-center">
          <Reveal className="relative min-h-[560px] md:min-h-[640px] surface-bone overflow-hidden">
            <Image
              src="/assets/webp/people/tangi-iigonda-ceo-suit-cutout.webp"
              alt="Tangi Iigonda, CEO of Tuppaman"
              fill
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-contain object-bottom"
            />
          </Reveal>
          <Reveal className="max-w-[560px]">
            <p className="eyebrow">Leadership</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-ink"
              style={{ fontSize: "clamp(36px,4vw,64px)" }}
            >
              Tangi Iigonda
            </h2>
            <p className="mt-3 text-bronze-deep text-[12px] font-bold tracking-[0.2em] uppercase">Chief Executive Officer</p>
            <p className="mt-7 mb-5 text-muted text-[17px] leading-[1.65]">
              Tangi Iigonda leads Tuppaman as CEO. The role is publicly stated. A fuller biography, including qualifications, employment history and awards, will be added only after the client confirms the wording.
            </p>
            <p className="mb-7 text-muted text-[17px] leading-[1.65]">
              Publicly discoverable sources support a Tuppaman positioning around project management, venture incubation, innovation advisory and strategic partnerships. This supports high-level positioning only. It does not establish a full executive biography, qualifications, awards or operating results.
            </p>
            <TextLink href="/contact">Start a conversation</TextLink>
          </Reveal>
        </div>
      </section>

      <section className="surface-bone py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[820px] mx-auto text-center">
          <Reveal>
            <p className="eyebrow">Operating model</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(36px,4.5vw,64px)" }}
            >
              Agriculture, technology and venture execution are one conversation.
            </h2>
            <p className="mt-6 text-muted text-[17px] leading-[1.65]">
              Tuppaman treats these as a single operating model, not three departments that share a logo. A farming decision becomes a manufacturing question becomes a technology investment becomes a research finding becomes a training need. The structure exists to make that loop visible, not to break it into separate invoices.
            </p>
          </Reveal>
        </div>
      </section>

      <CTABanner
        eyebrow="Tender & partnership inquiries"
        title={
          <>
            Build the next
            <br />
            operating system.
          </>
        }
        body="Tell us what needs to work. We will bring the structure, tools and precision."
        background="/assets/webp/images/contact-operations-yard.webp"
        backgroundAlt="Conceptual agricultural operations yard before dawn"
        ctaLabel="Start an inquiry"
        ctaHref="/contact"
      />
    </>
  );
}
