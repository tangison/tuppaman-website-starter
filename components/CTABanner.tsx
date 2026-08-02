import Image from "next/image";
import { ButtonLink } from "./Button";
import { Reveal } from "./Reveal";

type CTABannerProps = {
  eyebrow?: string;
  title: React.ReactNode;
  body?: string;
  background: string;
  backgroundAlt: string;
  ctaLabel: string;
  ctaHref: string;
};

export function CTABanner({
  eyebrow = "Tender & partnership inquiries",
  title,
  body,
  background,
  backgroundAlt,
  ctaLabel,
  ctaHref,
}: CTABannerProps) {
  return (
    <section className="surface-ink relative overflow-clip flex items-end justify-center px-6 pt-[120px] pb-[85px] text-center min-h-[760px] md:min-h-[820px]">
      <Image
        src={background}
        alt={backgroundAlt}
        fill
        priority={false}
        sizes="100vw"
        className="object-cover"
      />
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, rgba(20,19,15,0.05), rgba(20,19,15,0.9))" }}
        aria-hidden="true"
      />
      <Reveal className="relative z-[2] max-w-[920px] flex flex-col items-center">
        {eyebrow ? <p className="eyebrow text-center">{eyebrow}</p> : null}
        <h2
          className="font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] text-bone text-center"
          style={{ fontSize: "clamp(48px, 6vw, 98px)" }}
        >
          {title}
        </h2>
        {body ? (
          <p className="max-w-[620px] mx-auto mt-6 mb-8 text-[18px] leading-[1.55] text-bone/85">{body}</p>
        ) : null}
        <ButtonLink href={ctaHref} variant="bronze" wide>
          {ctaLabel}
        </ButtonLink>
      </Reveal>
    </section>
  );
}
