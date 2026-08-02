import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { capabilities } from "@/lib/capabilities";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { TextLink } from "@/components/TextLink";
import { CapabilityCard } from "@/components/CapabilityCard";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Tuppaman | Engineered Agriculture",
  description: "Agricultural systems, technology and execution for Namibia.",
  alternates: { canonical: "/" },
};

const trustItems = [
  {
    title: "Namibian-founded",
    body: "Built with local operating conditions in view.",
  },
  {
    title: "Multi-sector capability",
    body: "Agriculture, manufacturing, technology and advisory.",
  },
  {
    title: "Partnership-ready",
    body: "Structured for tender and implementation conversations.",
  },
];

const insightPreviews = [
  {
    category: "Systems",
    title: "From sensing hardware to operational decisions",
    image: "/assets/webp/objects/agricultural-sensor-test-board.webp",
    alt: "Conceptual agricultural sensor test board",
  },
  {
    category: "Manufacturing",
    title: "Designing production systems around real constraints",
    image: "/assets/webp/objects/feed-processing-auger.webp",
    alt: "Conceptual feed processing auger",
  },
  {
    category: "Resource use",
    title: "Better visibility across water and energy systems",
    image: "/assets/webp/objects/solar-pump-controller.webp",
    alt: "Conceptual solar pump controller",
  },
];

export default function HomePage() {
  return (
    <>
      <section
        className="surface-charcoal relative overflow-clip flex items-end"
        style={{ minHeight: "100svh", padding: "160px clamp(24px,6vw,96px) clamp(62px,7vw,104px)" }}
      >
        <Image
          src="/assets/webp/images/hero-engineered-fields.webp"
          alt="Conceptual engineered agricultural fields at dawn"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(20,19,15,0.02) 20%, rgba(20,19,15,0.86) 90%)",
          }}
          aria-hidden="true"
        />
        <div className="absolute z-[2] right-[4vw] top-[17vh] w-[min(360px,27vw)] opacity-[0.84] [filter:sepia(0.15)_contrast(1.06)] pointer-events-none hidden sm:block">
          <Image
            src="/assets/webp/objects/wolf-standing-profile.webp"
            alt=""
            width={768}
            height={512}
            className="w-full h-auto"
            aria-hidden="true"
          />
        </div>
        <Reveal className="relative z-[2] w-[min(920px,86%)]">
          <p className="eyebrow">Where instinct meets precision</p>
          <h1
            className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.85] text-bone"
            style={{ fontSize: "clamp(54px,7.4vw,124px)" }}
          >
            Engineered agriculture.
            <br />
            Instinct-driven.
          </h1>
          <p className="max-w-[480px] mt-6 mb-7 text-[clamp(17px,1.8vw,22px)] text-bone/85">
            Agriculture, technology and execution for Namibia.
          </p>
          <ButtonLink href="/solutions" variant="bronze">
            Explore Tuppaman
          </ButtonLink>
        </Reveal>
      </section>

      <section
        aria-labelledby="trust-title"
        className="surface-bone relative overflow-clip"
        style={{ minHeight: "620px", padding: "130px clamp(24px,6vw,96px)" }}
      >
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-[0.85fr_1.55fr] gap-[70px] items-center">
          <Reveal className="md:self-start">
            <p className="eyebrow">Built for practical delivery</p>
            <h2
              id="trust-title"
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-ink max-w-[480px]"
              style={{ fontSize: "clamp(52px,6vw,90px)" }}
            >
              Ready to operate.
            </h2>
          </Reveal>
          <Reveal className="relative z-[2]">
            <div className="grid sm:grid-cols-3 border-y border-line-light">
              {trustItems.map((item) => (
                <div
                  key={item.title}
                  className="min-h-[210px] py-[34px] px-6 border-line-light sm:border-r last:border-r-0 sm:border-b-0 border-b"
                >
                  <strong className="block text-[19px] uppercase">{item.title}</strong>
                  <span className="block mt-[15px] text-muted text-[14px] leading-[1.55]">{item.body}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
        <Image
          src="/assets/webp/objects/inline-irrigation-water-meter.webp"
          alt="Conceptual inline irrigation water meter"
          width={768}
          height={512}
          aria-hidden="true"
          className="hidden md:block absolute right-[-9%] bottom-[-26%] w-[min(560px,38vw)] opacity-[0.14] -rotate-12 pointer-events-none"
        />
      </section>

      <section
        aria-labelledby="solutions-title"
        className="surface-charcoal"
        style={{ padding: "140px clamp(24px,6vw,96px)" }}
      >
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="max-w-[900px] mx-auto mb-20 text-center">
            <p className="eyebrow">One operating system</p>
            <h2
              id="solutions-title"
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-bone"
              style={{ fontSize: "clamp(48px,6vw,98px)" }}
            >
              Seven capabilities.
              <br />
              One standard.
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border-t border-l border-line-dark">
            {capabilities.map((capability, index) => (
              <CapabilityCard
                key={capability.slug}
                capability={capability}
                wide={index === 0 || index === 4}
                invert
              />
            ))}
          </div>
          <Reveal className="mt-16 text-center">
            <ButtonLink href="/solutions" variant="outline" wide>
              See the full system
            </ButtonLink>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="technology-title"
        className="surface-bone"
        style={{ minHeight: "920px", padding: "140px clamp(24px,6vw,96px)" }}
      >
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-[0.7fr_1.3fr] gap-12 items-center">
          <Reveal className="relative z-[3] max-w-[520px]">
            <p className="eyebrow">Tuppaman systems</p>
            <h2
              id="technology-title"
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-ink"
              style={{ fontSize: "clamp(48px,6vw,98px)" }}
            >
              See the farm.
              <br />
              Run the operation.
            </h2>
            <p className="max-w-[440px] mt-7 mb-7 text-muted text-[18px] leading-[1.6]">
              Modular agricultural systems, sensing hardware and operational software designed to work together.
            </p>
            <TextLink href="/technology">Explore agricultural technology</TextLink>
          </Reveal>
          <div
            className="relative min-h-[510px] md:min-h-[660px]"
            aria-label="Conceptual agricultural technology components"
          >
            <div
              className="absolute border border-bronze/33 rounded-full orbit-one"
              style={{ inset: "15% 2% 5% 9%" }}
              aria-hidden="true"
            />
            <div
              className="absolute border border-bronze/33 rounded-full orbit-two"
              style={{ inset: "26% 13% 15% 21%" }}
              aria-hidden="true"
            />
            <Reveal className="absolute z-[2] left-[2%] bottom-[1%] w-[64%]">
              <Image
                src="/assets/webp/objects/modular-aquaponics-grow-bed.webp"
                alt="Conceptual modular aquaponics grow bed"
                width={768}
                height={512}
                className="w-full h-auto object-contain"
              />
            </Reveal>
            <Reveal className="absolute z-[2] right-[-5%] top-[10%] w-[54%]" delay={120}>
              <Image
                src="/assets/webp/objects/nutrient-dosing-manifold.webp"
                alt="Conceptual nutrient dosing manifold"
                width={768}
                height={512}
                className="w-full h-auto object-contain"
              />
            </Reveal>
            <Reveal className="absolute z-[2] right-[11%] bottom-0 w-[25%]" delay={240}>
              <Image
                src="/assets/webp/objects/rugged-farm-operations-tablet.webp"
                alt="Conceptual farm operations tablet"
                width={480}
                height={320}
                className="w-full h-auto object-contain"
              />
            </Reveal>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="about-title"
        className="surface-paper"
        style={{ minHeight: "900px", padding: "120px clamp(24px,6vw,96px)" }}
      >
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-[0.95fr_0.9fr_0.7fr] gap-8 items-center">
          <Reveal className="hidden md:block" aria-hidden="true">
            <Image
              src="/assets/webp/objects/wolf-head-portrait.webp"
              alt=""
              width={768}
              height={512}
              aria-hidden="true"
              className="w-full h-auto [filter:sepia(0.35)_saturate(0.65)_contrast(1.1)]"
            />
          </Reveal>
          <Reveal className="max-w-[550px]">
            <p className="eyebrow">About Tuppaman</p>
            <h2
              id="about-title"
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-ink"
              style={{ fontSize: "clamp(48px,6vw,98px)" }}
            >
              Instinct is
              <br />a discipline.
            </h2>
            <p className="max-w-[470px] mt-7 mb-7 text-muted text-[18px] leading-[1.65]">
              Tuppaman connects practical agriculture with technology, structured execution and the resolve to build systems that hold up in real operating conditions.
            </p>
            <TextLink href="/about">Read the Tuppaman story</TextLink>
          </Reveal>
          <Reveal className="relative min-h-[620px] surface-bone overflow-hidden self-end" delay={120}>
            <Image
              src="/assets/webp/people/tangi-iigonda-ceo-standing-suit-cutout.webp"
              alt="Tangi Iigonda, CEO of Tuppaman"
              width={864}
              height={1821}
              className="absolute inset-0 w-full h-[92%] object-contain object-bottom"
            />
            <div className="absolute inset-x-0 bottom-0 p-5 surface-ink">
              <strong className="block text-bone">Tangi Iigonda</strong>
              <span className="block mt-1 text-bone/70 text-[13px]">Chief Executive Officer</span>
            </div>
          </Reveal>
        </div>
      </section>

      <section
        aria-labelledby="impact-title"
        className="surface-charcoal relative overflow-clip flex items-center"
        style={{ minHeight: "860px", padding: "130px clamp(24px,6vw,96px)" }}
      >
        <Image
          src="/assets/webp/images/impact-climate-smart-site.webp"
          alt="Conceptual climate-smart agricultural site in Namibia"
          fill
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, rgba(20,19,15,0.94), rgba(20,19,15,0.48) 62%, rgba(20,19,15,0.12))",
          }}
          aria-hidden="true"
        />
        <Reveal className="relative z-[3] max-w-[740px]">
          <p className="eyebrow">Climate-smart by design</p>
          <h2
            id="impact-title"
            className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-bone"
            style={{ fontSize: "clamp(48px,6vw,98px)" }}
          >
            Resourceful growth,
            <br />
            measured.
          </h2>
          <p className="max-w-[520px] mt-7 mb-8 text-bone/85 text-[18px] leading-[1.6]">
            Production systems shaped around water, energy and the conditions in which they must operate.
          </p>
          <ButtonLink href="/solutions/farming-agriculture" variant="outline">
            Explore the approach
          </ButtonLink>
        </Reveal>
        <div className="absolute z-[3] right-[2vw] bottom-[-4%] w-[min(650px,46vw)] flex items-end pointer-events-none" aria-hidden="true">
          <Image
            src="/assets/webp/objects/solar-water-pump-assembly.webp"
            alt=""
            width={768}
            height={512}
            className="w-[66%] h-auto"
            aria-hidden="true"
          />
          <Image
            src="/assets/webp/objects/irrigation-solenoid-valve.webp"
            alt=""
            width={480}
            height={320}
            className="w-[42%] h-auto -ml-[14%]"
            aria-hidden="true"
          />
        </div>
      </section>

      <section
        aria-labelledby="insights-title"
        className="surface-bone"
        style={{ padding: "140px clamp(24px,6vw,96px)" }}
      >
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-[70px]">
            <div>
              <p className="eyebrow">Research &amp; insight</p>
              <h2
                id="insights-title"
                className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-ink"
                style={{ fontSize: "clamp(48px,6vw,98px)" }}
              >
                Field thinking,
                <br />
                made useful.
              </h2>
            </div>
            <TextLink href="/insights" className="self-start md:self-end">
              View all insights
            </TextLink>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-line-light">
            {insightPreviews.map((item) => (
              <Reveal
                key={item.title}
                className="min-h-[470px] p-6 flex flex-col justify-between border-line-light md:border-r last:border-r-0 md:border-b-0 border-b"
              >
                <Image
                  src={item.image}
                  alt={item.alt}
                  width={480}
                  height={260}
                  className="w-full h-[260px] object-contain"
                />
                <div className="mt-6">
                  <span className="text-bronze-deep text-[11px] font-bold tracking-[0.15em] uppercase">{item.category}</span>
                  <h3 className="mt-[14px] font-display font-bold uppercase text-[24px] leading-[1] tracking-[-0.04em] text-ink max-w-[360px]">
                    {item.title}
                  </h3>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 text-muted text-[14px] max-w-[640px]">
            These are editorial topics, not published case studies. Verified articles will appear on the{" "}
            <Link href="/insights" className="underline underline-offset-4 hover:text-bronze">
              Insights
            </Link>{" "}
            page once approved.
          </p>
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
