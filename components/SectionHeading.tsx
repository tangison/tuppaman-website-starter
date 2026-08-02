import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  align?: "left" | "center";
  className?: string;
  invert?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  align = "left",
  className = "",
  invert = false,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={`${align === "center" ? "max-w-[900px] mx-auto mb-20 text-center" : "mb-12"} ${className}`}
    >
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2
        className={`font-display font-bold uppercase tracking-[-0.055em] leading-[0.88] ${
          invert ? "text-bone" : "text-ink"
        }`}
        style={{ fontSize: "clamp(48px, 6vw, 98px)" }}
      >
        {title}
      </h2>
    </Reveal>
  );
}
