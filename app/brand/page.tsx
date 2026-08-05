import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { TextLink } from "@/components/TextLink";

export const metadata: Metadata = {
  title: "Brand | Tuppaman",
  description: "The approved Tuppaman identity system, palette, typography and motion rules.",
  alternates: { canonical: "/brand" },
};

const palette = [
  { name: "Bone", token: "--tp-bone", value: "#F1E8D7", use: "Main paper surface" },
  { name: "Paper", token: "--tp-paper", value: "#FBF7EF", use: "Bright content surface" },
  { name: "Ink", token: "--tp-ink", value: "#14130F", use: "Type and dark fields" },
  { name: "Charcoal", token: "--tp-charcoal", value: "#1D1B17", use: "Inverted sections" },
  { name: "Bronze", token: "--tp-bronze", value: "#B58745", use: "One restrained accent" },
  { name: "Muted", token: "--tp-muted", value: "#766D61", use: "Supporting copy only" },
];

const typography = [
  {
    role: "Display",
    family: "Archivo Narrow",
    use: "Headings and editorial statements",
    note: "Tightly tracked, heavy, slightly compressed. Echoes the wordmark.",
  },
  {
    role: "Body and interface",
    family: "Manrope",
    use: "Body copy, navigation, forms, captions",
    note: "Clean grotesk, sized at 16px or larger for body.",
  },
];

const misuse = [
  "Do not redraw, retype, recolour or prompt-generate the logo.",
  "Do not stretch the wordmark or change the proportions of the wolf silhouette.",
  "Do not place the primary logo on backgrounds that fall below WCAG 2.2 AA contrast.",
  "Do not add gradients, shadows, glows or decorative effects to the mark.",
  "Do not use a luxury serif, gradient-filled type, cartoon display font or generic geometric SaaS style.",
  "Do not copy logo pixels from generated design-reference images. Overlay the actual logo asset in production.",
];

const motionRules = [
  {
    title: "Purpose",
    body: "Motion reinforces hierarchy, never decoration. Every animated element should answer why it is moving.",
  },
  {
    title: "Hierarchy",
    body: "Primary motion is reserved for hero entrances and section reveals. Secondary motion is limited to hover, focus and small interaction feedback.",
  },
  {
    title: "Timing",
    body: "Reveal transitions are 560ms. Hover and interaction transitions are 180 to 220ms. No animation exceeds 800ms unless it tells a complete story.",
  },
  {
    title: "Easing",
    body: "Use cubic-bezier(0.16, 1, 0.3, 1) for entrances. Avoid linear easing except for steady progress indicators.",
  },
  {
    title: "Scroll behaviour",
    body: "Reveal on intersection at 12% threshold. Parallax image drift is permitted but never on text. Smooth scroll is enabled only when motion is allowed.",
  },
  {
    title: "Reduced motion",
    body: "Respect prefers-reduced-motion. Disable reveal transforms, smooth scroll, parallax and staggered entrances. Show final state immediately.",
  },
  {
    title: "Cleanup",
    body: "IntersectionObserver instances disconnect on unmount. Body scroll lock is released when menus close. No setInterval is left running after a route change.",
  },
  {
    title: "Performance budget",
    body: "Use CSS transforms and opacity for animation. Avoid animating layout properties. One primary motion engine unless a measured need justifies more.",
  },
];

export default function BrandPage() {
  return (
    <>
      <PageHeader
        eyebrow="Brand system"
        title={
          <>
            Where instinct
            <br />
            meets precision.
          </>
        }
        intro="The approved Tuppaman identity, palette, typography, image and motion rules. Public, so partners and internal teams can apply it consistently."
      />

      <section className="surface-bone py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-12">
            <p className="eyebrow">Logo treatments</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(28px,3vw,44px)" }}
            >
              The fixed mark.
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.65] max-w-[620px]">
              The fixed mark is a thick, rounded TUPPAMAN wordmark with a fused howling-wolf silhouette and a small warm bronze monogram accent. Use the supplied logo unchanged. The current package is derived from a screenshot and is not a claim of an official editable SVG. Request original vector artwork before production launch.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Reveal className="surface-paper border border-line-light p-8 md:p-10 flex flex-col items-center justify-center min-h-[260px]">
              <Image
                src="/assets/webp/logos/tuppaman-primary-transparent.webp"
                alt="Tuppaman primary logo on light surface"
                width={440}
                height={96}
                className="w-[260px] h-auto"
              />
              <p className="mt-6 text-[12px] uppercase tracking-[0.18em] text-muted">Primary, light surface</p>
            </Reveal>
            <Reveal className="surface-charcoal p-8 md:p-10 flex flex-col items-center justify-center min-h-[260px]" delay={80}>
              <Image
                src="/assets/webp/logos/tuppaman-reversed-on-charcoal.webp"
                alt="Tuppaman reversed logo on charcoal surface"
                width={440}
                height={96}
                className="w-[260px] h-auto"
              />
              <p className="mt-6 text-[12px] uppercase tracking-[0.18em] text-bone/60">Reversed, dark surface (preview)</p>
            </Reveal>
          </div>

          <Reveal className="mt-6 surface-paper border border-line-light p-6">
            <p className="eyebrow">Asset status</p>
            <p className="text-muted text-[14px] leading-[1.65]">
              Primary, on-white, reversed and wolf-symbol treatments are derivative previews. Authentic editable logo source (SVG, AI, EPS or vector PDF) is missing and must be requested before production launch. The wolf-symbol treatment is exploratory only and is not authorised as a standalone mark until confirmed.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="surface-paper py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-12">
            <p className="eyebrow">Palette</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(28px,3vw,44px)" }}
            >
              Bone, ink, charcoal, bronze.
            </h2>
            <p className="mt-4 text-muted text-[15px] leading-[1.65] max-w-[620px]">
              The palette is a build recommendation derived from the supplied mark and the approved direction. Sample actual brand colour values from the original vector artwork when it becomes available.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-px bg-line-light">
            {palette.map((color) => (
              <Reveal key={color.name} className="surface-paper p-5 min-h-[200px] flex flex-col">
                <div
                  className="w-full h-20 mb-4 border border-line-light"
                  style={{ background: color.value }}
                  aria-hidden="true"
                />
                <p className="font-display font-bold uppercase tracking-[-0.02em] text-ink text-[16px]">{color.name}</p>
                <p className="mt-1 text-muted text-[12px]">{color.value}</p>
                <p className="mt-3 text-muted text-[12px] leading-[1.5]">{color.use}</p>
                <p className="mt-auto pt-3 text-[11px] text-muted/70">{color.token}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-bone py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-12">
            <p className="eyebrow">Typography</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(28px,3vw,44px)" }}
            >
              Archivo Narrow. Manrope.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-6">
            {typography.map((item) => (
              <Reveal key={item.role} className="surface-paper border border-line-light p-8">
                <p className="eyebrow">{item.role}</p>
                <p
                  className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
                  style={{ fontSize: "clamp(36px,4vw,64px)" }}
                >
                  {item.family}
                </p>
                <p className="mt-4 text-muted text-[14px] leading-[1.65]">{item.use}</p>
                <p className="mt-2 text-muted text-[13px] leading-[1.55] italic">{item.note}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-charcoal py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-12">
            <p className="eyebrow">Image direction</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-bone"
              style={{ fontSize: "clamp(28px,3vw,44px)" }}
            >
              Tactile grain. Low-chroma earth. Bronze reflections.
            </h2>
            <p className="mt-4 text-bone/80 text-[15px] leading-[1.65] max-w-[620px]">
              Commissioned-feeling Namibian agriculture, industrial craft, water infrastructure, aquaponics and sensor detail. No generic tractor-at-sunset, no smiling farmer with tablet, no blue or purple glow, no decorative blobs, no fabricated facility signage.
            </p>
          </Reveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { src: "/assets/webp/objects/wolf-head-portrait.webp", alt: "Conceptual wolf portrait" },
              { src: "/assets/webp/objects/soil-moisture-probe.webp", alt: "Conceptual soil moisture probe" },
              { src: "/assets/webp/objects/modular-aquaponics-grow-bed.webp", alt: "Conceptual modular aquaponics grow bed" },
              { src: "/assets/webp/objects/solar-water-pump-assembly.webp", alt: "Conceptual solar water pump assembly" },
            ].map((image, index) => (
              <Reveal
                key={image.src}
                className="relative aspect-square border border-line-dark"
                delay={index * 60}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(min-width: 768px) 22vw, 45vw"
                  className="object-contain p-6"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-bone py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[1440px] mx-auto">
          <Reveal className="mb-12">
            <p className="eyebrow">Motion rules</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink"
              style={{ fontSize: "clamp(28px,3vw,44px)" }}
            >
              Motion is part of the design system, not decoration.
            </h2>
          </Reveal>
          <div className="grid md:grid-cols-2 gap-px bg-line-light">
            {motionRules.map((rule, index) => (
              <Reveal
                key={rule.title}
                className="surface-bone p-6 md:p-8 min-h-[180px]"
                delay={index * 40}
              >
                <span className="text-bronze-deep text-[11px] font-bold tracking-[0.2em] tabular">{`0${index + 1}`}</span>
                <h3 className="mt-2 font-display font-bold uppercase text-[20px] leading-[1] tracking-[-0.04em] text-ink">
                  {rule.title}
                </h3>
                <p className="mt-4 text-muted text-[14px] leading-[1.6]">{rule.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="surface-paper py-[100px] px-[clamp(24px,6vw,96px)]">
        <div className="max-w-[820px] mx-auto">
          <Reveal>
            <p className="eyebrow">Logo misuse</p>
            <h2
              className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.9] text-ink mb-6"
              style={{ fontSize: "clamp(28px,3vw,44px)" }}
            >
              Do not.
            </h2>
            <ul className="space-y-3">
              {misuse.map((rule) => (
                <li
                  key={rule}
                  className="flex gap-3 text-muted text-[15px] leading-[1.6] border-l-2 border-bronze pl-4"
                >
                  {rule}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-12 surface-bone border border-line-light p-6">
            <p className="eyebrow">Downloads</p>
            <h3 className="font-display font-bold uppercase tracking-[-0.04em] leading-[1] text-ink text-[20px]">
              Approved assets only
            </h3>
            <p className="mt-4 text-muted text-[14px] leading-[1.65]">
              Download links appear here only for approved assets. The current derivative preview set is not approved for production use. Request the original vector artwork through Tangison Studio before launch.
            </p>
            <p className="mt-4">
              <TextLink href="https://studio.tangison.com">Tangison Studio</TextLink>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
