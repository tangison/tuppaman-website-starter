import Link from "next/link";

type TextLinkProps = {
  children: React.ReactNode;
  href: string;
  className?: string;
};

export function TextLink({ children, href, className = "" }: TextLinkProps) {
  const internal = href.startsWith("/") || href.startsWith("#");
  if (internal) {
    return (
      <Link href={href} className={`text-link ${className}`.trim()}>
        <span>{children}</span>
        <span aria-hidden="true">↗</span>
      </Link>
    );
  }
  return (
    <a href={href} className={`text-link ${className}`.trim()} rel="noopener noreferrer">
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}
