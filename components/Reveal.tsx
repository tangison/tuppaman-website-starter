"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
  href?: string;
  delay?: number;
  // Allow arbitrary anchor/div attributes (aria-*, role, etc.) without breaking strict typing.
  [key: string]: unknown;
};

export function Reveal({ children, className = "", as, href, delay = 0, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      node.classList.add("is-visible");
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const target = entry.target as HTMLElement;
            if (delay > 0) {
              window.setTimeout(() => target.classList.add("is-visible"), delay);
            } else {
              target.classList.add("is-visible");
            }
            observer.unobserve(target);
          }
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delay]);

  const classNameFinal = `reveal ${className}`.trim();

  if (href) {
    return (
      <Link ref={ref as React.RefObject<HTMLAnchorElement>} href={href} className={classNameFinal} {...rest}>
        {children}
      </Link>
    );
  }

  const Component = (as ?? "div") as React.ElementType;
  return (
    <Component ref={ref} className={classNameFinal} {...rest}>
      {children}
    </Component>
  );
}
