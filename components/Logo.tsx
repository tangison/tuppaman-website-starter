import Image from "next/image";

type LogoProps = {
  variant?: "primary" | "reversed";
  className?: string;
  priority?: boolean;
  width?: number;
};

export function Logo({ variant = "primary", className = "", priority = false, width = 176 }: LogoProps) {
  const src =
    variant === "reversed"
      ? "/assets/webp/logos/tuppaman-reversed-on-charcoal.webp"
      : "/assets/webp/logos/tuppaman-primary-transparent.webp";

  return (
    <Image
      src={src}
      alt="Tuppaman"
      width={width}
      height={Math.round(width * (290 / 1330))}
      priority={priority}
      className={className}
      sizes={`${width}px`}
    />
  );
}
