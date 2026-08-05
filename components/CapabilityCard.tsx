import Image from "next/image";
import type { Capability } from "@/lib/capabilities";
import { Reveal } from "./Reveal";

type CapabilityCardProps = {
  capability: Capability;
  wide?: boolean;
  invert?: boolean;
};

export function CapabilityCard({ capability, wide = false, invert = false }: CapabilityCardProps) {
  return (
    <Reveal
      href={`/solutions/${capability.slug}`}
      aria-label={`Read more about ${capability.title}`}
      className={`group card-depth relative min-h-[320px] p-6 overflow-hidden border ${
        invert ? "border-line-dark" : "border-line-light"
      } ${wide ? "md:col-span-2" : ""}`}
    >
      <span
        className={`relative z-[2] block max-w-[260px] text-[13px] font-bold tracking-[0.04em] uppercase ${
          invert ? "text-bone" : "text-ink"
        }`}
      >
        <span className={`block text-[11px] font-bold tracking-[0.2em] tabular ${invert ? "text-bronze" : "text-bronze-deep"} mb-2`}>{capability.index}</span>
        {capability.title}
      </span>
      <Image
        src={capability.heroObject}
        alt={capability.hardware[0]?.alt ?? `Conceptual ${capability.title} hardware`}
        width={480}
        height={320}
        sizes={wide ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 100vw"}
        className={`absolute right-[-5%] bottom-[-9%] w-[75%] h-[72%] object-contain saturate-[0.82] transition-transform duration-[420ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2.5 group-hover:scale-[1.04]`}
      />
      <span className="sr-only">Read more about {capability.title}</span>
    </Reveal>
  );
}
