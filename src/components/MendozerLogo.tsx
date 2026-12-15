interface MendozerLogoProps {
  tone?: "light" | "dark";
  size?: "sm" | "md";
}

export function MendozerLogo({
  tone = "light",
  size = "md",
}: MendozerLogoProps) {
  const heightClass = size === "sm" ? "h-5" : "h-7";
  const colorClass = tone === "dark" ? "" : "brightness-0";

  return (
    <img
      src="/images/partners/mendozer-logo-mono-white.svg"
      alt="Mendozer Investments"
      width={1024}
      height={401}
      className={`${heightClass} w-auto object-contain select-none shrink-0 ${colorClass}`}
    />
  );
}
