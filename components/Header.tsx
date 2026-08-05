"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScroll = useRef(0);

  useEffect(() => {
    setMenuOpen(false);
    document.body.style.overflow = "";
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 32);
      setHidden(current > lastScroll.current && current > 180 && !menuOpen);
      lastScroll.current = current;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        ref={headerRef}
        data-header
        className={`fixed z-[var(--z-header)] left-1/2 -translate-x-1/2 top-[18px] w-[min(calc(100%-40px),1440px)] min-h-[64px] px-5 py-2.5 flex items-center justify-between rounded-full border border-white/20 bg-paper/83 backdrop-blur-[14px] transition-[transform,background,box-shadow] duration-200 ${
          hidden ? "is-hidden -translate-y-[130%]" : ""
        } ${scrolled ? "shadow-[0_12px_35px_rgba(20,19,15,0.12)]" : ""}`}
        style={hidden ? { transform: "translate(-50%, -130%)" } : { transform: "translate(-50%, 0)" }}
      >
        <Link href="/" aria-label="Tuppaman home" className="inline-flex items-center">
          <Logo width={176} priority />
        </Link>
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-[clamp(20px,2.4vw,38px)] text-[13px]">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-2.5 transition-colors ${
                isActive(item.href) ? "text-bronze-deep" : "text-ink hover:text-bronze-deep"
              }`}
            >
              {item.label}
              <span
                className={`absolute left-0 bottom-1 w-full h-px bg-bronze origin-right transition-transform duration-200 ${
                  isActive(item.href) ? "scale-x-100 origin-left" : "scale-x-0 hover:scale-x-100 hover:origin-left"
                }`}
              />
            </Link>
          ))}
        </nav>
        <button
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setMenuOpen((open) => !open)}
          className="md:hidden w-11 h-11 px-2.5 py-[13px] border-0 bg-transparent cursor-pointer flex flex-col justify-center items-center"
        >
          <span
            className={`block w-full h-0.5 my-[5px] bg-ink transition-transform duration-200 ${
              menuOpen ? "translate-y-[3.5px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-full h-0.5 my-[5px] bg-ink transition-transform duration-200 ${
              menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
            }`}
          />
          <span className="sr-only">{menuOpen ? "Close navigation" : "Open navigation"}</span>
        </button>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
