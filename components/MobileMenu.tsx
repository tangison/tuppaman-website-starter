"use client";

import Link from "next/link";
import Image from "next/image";
import { site } from "@/lib/site";

type MobileMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      aria-hidden={!open}
      className={`md:hidden fixed z-[var(--z-mobile-menu)] inset-0 pt-[130px] pb-[60px] px-8 grid grid-cols-1 bg-ink text-bone transition-[opacity,transform,visibility] duration-300 ${
        open ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-3"
      }`}
    >
      <nav aria-label="Mobile navigation" className="flex flex-col justify-center gap-2 relative z-10">
        {site.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="font-display font-bold uppercase leading-[0.95] tracking-[-0.04em] text-bone hover:text-bronze transition-colors"
            style={{ fontSize: "clamp(42px, 8vw, 82px)" }}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <Image
        src="/assets/webp/objects/wolf-sculptural-howling.webp"
        alt=""
        width={576}
        height={683}
        aria-hidden="true"
        className="absolute right-[-10%] bottom-[-8%] w-[55%] max-h-[60vh] object-contain opacity-[0.28] pointer-events-none"
      />
    </div>
  );
}
