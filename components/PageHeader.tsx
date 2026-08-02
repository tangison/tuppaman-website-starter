import { Reveal } from "./Reveal";

type PageHeaderProps = {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  invert?: boolean;
};

export function PageHeader({ eyebrow, title, intro, invert = false }: PageHeaderProps) {
  return (
    <header
      className={`px-[clamp(24px,6vw,96px)] pt-[140px] md:pt-[180px] pb-16 ${
        invert ? "surface-ink" : "surface-paper"
      }`}
    >
      <div className="max-w-[1440px] mx-auto">
        <Reveal className="max-w-[920px]">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1
            className={`font-display font-bold uppercase tracking-[-0.055em] leading-[0.85] ${
              invert ? "text-bone" : "text-ink"
            }`}
            style={{ fontSize: "clamp(54px, 7.4vw, 124px)" }}
          >
            {title}
          </h1>
          {intro ? (
            <p
              className={`mt-6 max-w-[640px] text-[clamp(17px,1.8vw,22px)] leading-[1.5] ${
                invert ? "text-bone/80" : "text-muted"
              }`}
            >
              {intro}
            </p>
          ) : null}
        </Reveal>
      </div>
    </header>
  );
}
