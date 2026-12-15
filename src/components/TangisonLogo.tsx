interface TangisonLogoProps {
  tone?: "light" | "dark";
  size?: "sm" | "md";
}

export function TangisonLogo({
  tone = "light",
  size = "md",
}: TangisonLogoProps) {
  const src =
    tone === "dark"
      ? "/images/tangison-logo-white.png"
      : "/images/tangison-logo-black.png";
  const heightClass = size === "sm" ? "h-5" : "h-7";

  return (
    <img
      src={src}
      alt="Tangison"
      width={180}
      height={38}
      className={`${heightClass} w-auto object-contain select-none`}
    />
  );
}
