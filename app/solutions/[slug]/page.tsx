import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { capabilities, capabilityBySlug, capabilitySlugs } from "@/lib/capabilities";
import { Reveal } from "@/components/Reveal";
import { ButtonLink } from "@/components/Button";
import { TextLink } from "@/components/TextLink";
import { CTABanner } from "@/components/CTABanner";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return capabilitySlugs.map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  return params.then((resolved) => {
    const capability = capabilityBySlug(resolved.slug);
    if (!capability) {
      return {
        title: "Capability not found",
        robots: { index: false, follow: false },
      };
    }
    return {
      title: `${capability.title} | Solutions | Tuppaman`,
      description: capability.description,
      alternates: { canonical: `/solutions/${capability.slug}` },
      openGraph: {
        title: `${capability.title} | Tuppaman`,
        description: capability.description,
      },
    };
  });
}

export default async function CapabilityPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const capability = capabilityBySlug(slug);
  if (!capability) {
    notFound();
  }

  const others = capabilities.filter((item) => item.slug !== capability.slug).slice(0, 3);
  const isCharcoal = capability.primaryAccent === "charcoal";

  return (
    <>
      <section
        className={`${isCharcoal ? "surface-charcoal" : "surface-bone"} relative overflow-clip`}
        style={{ padding: "180px clamp(24px,6vw,96px) 100px" }}
      >
        <div className="max-w-[1440px] mx-auto grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
          <Reveal className="max-w-[640px]">
            <nav aria-label="Breadcrumb" className="mb-8 text-[12px] uppercase tracking-[0.18em]">
              <Link href="/solutions" className={`hover:text-bronze ${isCharcoal ? "text-bone/60" : "text-muted"}`}>
                Solutions
              </Link>
              <span className={`mx-2 ${isCharcoal ? "text-bone/30" : "text-muted/60"}`}>/</span>
              <span className={isCharcoal ? "text-bone" : "text-ink"}>{capability.index}</span>
            </nav>
            <p className="eyebrow">{`Capability ${capability.index} of ${capabilities.length}`}</p>
            <h1
              className={`font-display font-bold uppercase tracking-[-0.055em] leading-[0.85] ${
                isCharcoal ? "text-bone" : "text-ink"
              }`}
              style={{ fontSize: "clamp(48px,6.5vw,98px)" }}
            >
              {capability.title}
            </h1>
            <p
              className={`mt-6 max-w-[520px] text-[clamp(17px,1.8vw,22px)] leading-[1.5] ${
                isCharcoal ? "text-bone/85" : "text-muted"
              }`}
            >
              {capability.lead}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact" variant="bronze" wide>
                {capability.cta.label}
              </ButtonLink>
              <ButtonLink href="/solutions" variant={isCharcoal ? "outline" : "ghost"}>
                All capabilities
              </ButtonLink>
            </div>
          </Reveal>
          <Reveal className="relative min-h-[420px] md:min-h-[520px]" delay={120}>
            <Image
              src={capability.heroObject}
              alt={capability.hardware[0]?.alt ?? `Conceptual ${capability.title} hardware`}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-contain object-center"
            />
          </Reveal>
        </div>
      </section>

      <section className="surface-paper py-[120px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[860px] mx-auto">
          {capability.sections.map((section, index) => (
            <Reveal
              key={section.heading}
              className={`grid md:grid-cols-[0.3fr_0.7fr] gap-8 md:gap-12 py-12 border-t border-line-light ${
                index === capability.sections.length - 1 ? "border-b" : ""
              }`}
            >
              <div>
                <p className="eyebrow">{section.eyebrow}</p>
                <h2 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1] text-ink text-[clamp(22px,2vw,28px)]">
                  {section.heading}
                </h2>
              </div>
              <div className="space-y-5">
                {section.body.map((paragraph, pIndex) => (
                  <p key={pIndex} className="text-muted text-[17px] leading-[1.7]">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="surface-bone py-[120px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="max-w-[820px] mb-12">
            <p className="eyebrow">Hardware layer</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(32px,4vw,56px)" }}
            >
              Components that make the capability real.
            </h2>
            <p className="mt-6 text-muted text-[16px] leading-[1.65] max-w-[560px]">
              These are conceptual transparent cutouts used to illustrate the component layer of the capability. They are not evidence of Tuppaman ownership, facilities or deployed products.
            </p>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-line-light">
            {capability.hardware.map((item, index) => (
              <Reveal
                key={item.caption}
                className="surface-bone p-6 min-h-[280px] border-r border-b border-line-light flex flex-col"
                delay={index * 80}
              >
                <div className="relative flex-1 min-h-[180px]">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="object-contain object-center"
                  />
                </div>
                <p className="mt-4 text-[13px] font-bold tracking-[0.04em] uppercase text-ink">{item.caption}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-charcoal py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="eyebrow">Continue</p>
              <h2
                className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-bone"
                style={{ fontSize: "clamp(28px,3vw,44px)" }}
              >
                Other capabilities
              </h2>
            </div>
            <TextLink href="/solutions">All capabilities</TextLink>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-line-dark">
            {others.map((other) => (
              <Reveal
                key={other.slug}
                href={`/solutions/${other.slug}`}
                aria-label={`Read the ${other.title} capability`}
                className="surface-charcoal p-6 hover:bg-ink transition-colors flex flex-col gap-4"
              >
                <span className="text-bronze text-[11px] font-bold tracking-[0.2em] tabular">{other.index}</span>
                <h3 className="font-display font-bold uppercase text-[22px] leading-[1] tracking-[-0.04em] text-bone">
                  {other.title}
                </h3>
                <p className="text-bone/70 text-[14px] leading-[1.55]">{other.lead}</p>
                <span className="text-link mt-auto">
                  <span>Read</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </Reveal>
            ))}
          </div>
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
