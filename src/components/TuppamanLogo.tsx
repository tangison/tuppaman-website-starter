interface TuppamanLogoProps {
  tone?: "light" | "dark";
  size?: "sm" | "md";
  variant?: "full" | "icon";
}

export function TuppamanLogo({
  tone = "light",
  size = "sm",
  variant = "full",
}: TuppamanLogoProps) {
  const isDarkSurface = tone === "dark";
  const invertClass = isDarkSurface ? "brightness-0 invert" : "";

  if (variant === "icon") {
    const iconHeight = size === "md" ? "h-9" : "h-7";
    return (
      <img
        src="/assets/aistudio/wolf_icon_d027f6e4.png"
        alt="Tuppaman wolf emblem"
        width={509}
        height={572}
        className={`${iconHeight} w-auto object-contain select-none shrink-0 transition-[filter,opacity] duration-200 ${invertClass}`}
      />
    );
  }

  const wordmarkHeight = size === "md" ? "h-9 sm:h-10" : "h-6 sm:h-7";

  return (
    <img
      src="/assets/aistudio/tuppman_logo_6f27f07d.png"
      alt="Tuppaman"
      width={1979}
      height={428}
      className={`${wordmarkHeight} w-auto object-contain select-none shrink-0 transition-[filter,opacity] duration-200 ${invertClass}`}
    />
  );
}
