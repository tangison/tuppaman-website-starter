import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href: string;
  variant?: "bronze" | "outline" | "ghost";
  wide?: boolean;
  className?: string;
  ariaLabel?: string;
};

export function ButtonLink({ children, href, variant = "bronze", wide = false, className = "", ariaLabel }: ButtonProps) {
  const variantClass =
    variant === "outline" ? "button-outline" : variant === "ghost" ? "button-ghost" : "button-bronze";
  const wideClass = wide ? " button-wide" : "";
  return (
    <Link href={href} className={`button ${variantClass}${wideClass} ${className}`.trim()} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

type ButtonButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "bronze" | "outline" | "ghost";
  wide?: boolean;
};

export function Button({ children, variant = "bronze", wide = false, className = "", ...rest }: ButtonButtonProps) {
  const variantClass =
    variant === "outline" ? "button-outline" : variant === "ghost" ? "button-ghost" : "button-bronze";
  const wideClass = wide ? " button-wide" : "";
  return (
    <button className={`button ${variantClass}${wideClass} ${className}`.trim()} {...rest}>
      {children}
    </button>
  );
}
