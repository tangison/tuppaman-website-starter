import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { TextLink } from "@/components/TextLink";
import { CTABanner } from "@/components/CTABanner";

export const metadata: Metadata = {
  title: "Technology | Tuppaman",
  description: "Systems for aquaponics, precision farming and operational visibility.",
  alternates: { canonical: "/technology" },
};

const systemMap = [
  {
    step: "Sensing",
    body: "Soil moisture, water flow, energy use and field conditions turned into signals an operator can act on.",
    object: "/assets/webp/objects/soil-moisture-probe.webp",
    alt: "Conceptual soil moisture probe",
  },
  {
    step: "Connectivity",
    body: "Edge computing and rugged devices that keep information flowing between field, office and partner.",
    object: "/assets/webp/objects/farm-edge-computing-unit.webp",
    alt: "Conceptual farm edge computing unit",
  },
  {
    step: "Software",
    body: "Operational software positioning, not a live product. Records what the farm did and what it cost.",
    object: "/assets/webp/objects/rugged-farm-operations-tablet.webp",
    alt: "Conceptual farm operations tablet",
  },
  {
    step: "Response",
    body: "Controlled valves, dosing equipment and precision hardware that turn measurement into action.",
    object: "/assets/webp/objects/irrigation-solenoid-valve.webp",
    alt: "Conceptual irrigation solenoid valve",
  },
];

const modules = [
  {
    eyebrow: "Aquaponics module",
    title: "Built as modular, serviceable systems",
    body: [
      "Aquaponics is positioned as a manufactured, modular system, not a one-off installation. Grow beds, dosing manifolds and control hardware are designed to be assembled, inspected and serviced on a real operating rhythm.",
      "The framing keeps aquaponics as a production capability rather than a research artefact, while leaving operational claims to be confirmed with the client.",
    ],
    object: "/assets/webp/objects/modular-aquaponics-grow-bed.webp",
    alt: "Conceptual modular aquaponics grow bed",
  },
  {
    eyebrow: "Precision irrigation module",
    title: "Act on what the field is telling you",
    body: [
      "Precision irrigation connects measurement to action. Moisture probes, inline meters and controlled valves turn water from a monthly bill into a live signal that can be acted on this week.",
      "The capability is framed as a system story. Specific deployments, acreages and results remain unverified until the client supplies operational evidence.",
    ],
    object: "/assets/webp/objects/nutrient-dosing-manifold.webp",
    alt: "Conceptual nutrient dosing manifold",
  },
  {
    eyebrow: "Farm operations software",
    title: "Visibility without a simulated dashboard",
    body: [
      "Operational software is positioned as the layer that records what the farm did and what it cost. Tuppaman frames CRM and ERP capabilities as planning, not as a live customer dashboard or simulated data feed.",
      "No live product, customer database or simulated dashboard is implied. The framing is for partner and procurement conversations, not for end-user sign-up.",
    ],
    object: "/assets/webp/objects/rugged-farm-operations-tablet.webp",
    alt: "Conceptual rugged farm operations tablet",
  },
];

const gallery = [
  { src: "/assets/webp/objects/agricultural-sensor-test-board.webp", alt: "Conceptual agricultural sensor test board", caption: "Sensor test board" },
  { src: "/assets/webp/objects/precision-farming-drone.webp", alt: "Conceptual precision farming drone", caption: "Precision farming drone" },
  { src: "/assets/webp/objects/solar-pump-controller.webp", alt: "Conceptual solar pump controller", caption: "Solar pump controller" },
  { src: "/assets/webp/objects/inline-irrigation-water-meter.webp", alt: "Conceptual inline irrigation water meter", caption: "Inline water meter" },
  { src: "/assets/webp/objects/solar-water-pump-assembly.webp", alt: "Conceptual solar water pump assembly", caption: "Solar pump assembly" },
  { src: "/assets/webp/objects/irrigation-solenoid-valve.webp", alt: "Conceptual irrigation solenoid valve", caption: "Solenoid valve" },
];

export default function TechnologyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Tuppaman systems"
        title={
          <>
            See the farm.
            <br />
            Run the operation.
          </>
        }
        intro="One coherent systems story across sensing, connectivity, software and response. Not a page of unrelated gadgets."
      />

      <section className="surface-bone py-[120px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="max-w-[820px] mb-16">
            <p className="eyebrow">System map</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-ink"
              style={{ fontSize: "clamp(36px,4.5vw,64px)" }}
            >
              Sensing. Connectivity. Software. Response.
            </h2>
            <p className="mt-6 text-muted text-[17px] leading-[1.65] max-w-[560px]">
              A Tuppaman system is a loop, not a stack. Each layer exists to make the next one useful, and each one fails quietly if the layer before it is missing.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-line-light">
            {systemMap.map((item, index) => (
              <Reveal
                key={item.step}
                className="surface-bone p-6 min-h-[320px] border-r border-b border-line-light flex flex-col"
                delay={index * 80}
              >
                <span className="text-bronze-deep text-[11px] font-bold tracking-[0.2em] tabular">{`0${index + 1}`}</span>
                <h3 className="mt-3 font-display font-bold uppercase text-[22px] leading-[1] tracking-[-0.04em] text-ink">
                  {item.step}
                </h3>
                <div className="relative my-6 flex-1 min-h-[140px]">
                  <Image
                    src={item.object}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 768px) 45vw, 100vw"
                    className="object-contain object-center"
                  />
                </div>
                <p className="text-muted text-[14px] leading-[1.55]">{item.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {modules.map((module, index) => {
        const invert = index % 2 === 1;
        return (
          <section
            key={module.title}
            className={`${invert ? "surface-charcoal" : "surface-paper"} py-[120px] px-[clamp(24px,6vw,96px)]`}
          >
            <div className="max-w-[1440px] mx-auto grid md:grid-cols-2 gap-12 items-center">
              <Reveal className={`${invert ? "md:order-2" : ""} max-w-[560px]`}>
                <p className="eyebrow">{module.eyebrow}</p>
                <h2
                  className={`font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] ${
                    invert ? "text-bone" : "text-ink"
                  }`}
                  style={{ fontSize: "clamp(28px,3.5vw,48px)" }}
                >
                  {module.title}
                </h2>
                {module.body.map((paragraph, pIndex) => (
                  <p
                    key={pIndex}
                    className={`mt-5 text-[16px] leading-[1.7] ${invert ? "text-bone/80" : "text-muted"}`}
                  >
                    {paragraph}
                  </p>
                ))}
              </Reveal>
              <Reveal className={`${invert ? "md:order-1" : ""} relative min-h-[420px] md:min-h-[520px]`} delay={120}>
                <Image
                  src={module.object}
                  alt={module.alt}
                  fill
                  sizes="(min-width: 768px) 45vw, 100vw"
                  className="object-contain object-center"
                />
              </Reveal>
            </div>
          </section>
        );
      })}

      <section className="surface-bone py-[120px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="max-w-[820px] mb-12">
            <p className="eyebrow">Hardware gallery</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(32px,4vw,56px)" }}
            >
              Transparent component cutouts.
            </h2>
            <p className="mt-6 text-muted text-[16px] leading-[1.65] max-w-[560px]">
              These are conceptual transparent cutouts that show the component layer of the system. They are not evidence of Tuppaman ownership, facilities or deployed products.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 border-t border-l border-line-light">
            {gallery.map((item, index) => (
              <Reveal
                key={item.caption}
                className="surface-bone p-4 min-h-[200px] border-r border-b border-line-light flex flex-col"
                delay={index * 60}
              >
                <div className="relative flex-1 min-h-[120px]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 15vw, (min-width: 768px) 22vw, 45vw"
                    className="object-contain object-center"
                  />
                </div>
                <p className="mt-3 text-[11px] font-bold tracking-[0.04em] uppercase text-muted">{item.caption}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-paper py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[820px] mx-auto text-center">
          <Reveal>
            <p className="eyebrow">Technology consultation</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(32px,4vw,56px)" }}
            >
              Bring the system, not the gadgets.
            </h2>
            <p className="mt-6 mb-8 text-muted text-[17px] leading-[1.65]">
              Tell us what the operation needs to see, decide and act on. We will frame the system that fits, not the catalogue that sells.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <ButtonLink href="/contact" variant="bronze" wide>
                Start an inquiry
              </ButtonLink>
              <TextLink href="/solutions/agricultural-technology">Capability detail</TextLink>
            </div>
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
