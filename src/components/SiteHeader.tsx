"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail, Menu, Phone, Search, X } from "lucide-react";
import { SECTORS, SERVICE_LINES, SITE_CONTACT } from "@/data/tuppaman";
import { subscribeScroll } from "@/lib/scrollBus";
import { useEnquiry } from "@/components/EnquiryProvider";
import { TuppamanLogo } from "@/components/TuppamanLogo";
import { SearchDialog } from "@/components/SearchDialog";

type MenuKey = "sectors" | "services" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const { openEnquiry } = useEnquiry();
  const headerRef = useRef<HTMLElement | null>(null);
  const closeTimerRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);
  const openMenuRef = useRef<MenuKey>(null);
  const mobileOpenRef = useRef(false);

  const [scrolled, setScrolled] = useState(false);
  const [hiddenOnScroll, setHiddenOnScroll] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey>("services");
  const [searchOpen, setSearchOpen] = useState(false);

  openMenuRef.current = openMenu;
  mobileOpenRef.current = mobileOpen;

  const hasHeroAtTop = pathname === "/" || pathname === "/services" || pathname === "/project-management" || pathname === "/about" || pathname === "/client-portal" || pathname === "/contact" || pathname === "/brand";
  const isHomeTop = hasHeroAtTop && !scrolled && !mobileOpen && openMenu === null;
  const isDarkBar = (pathname === "/" || (hasHeroAtTop && !scrolled)) && !mobileOpen && openMenu === null;

  useEffect(() => {
    const el = headerRef.current;

    const getScrollOffset = () => {
      const hero = document.querySelector("[data-hero-banner]");
      const heroTop = hero ? hero.getBoundingClientRect().top : 0;
      const winY = Math.max(
        window.scrollY || 0,
        document.documentElement?.scrollTop || 0,
        document.body?.scrollTop || 0,
        heroTop < 0 ? -heroTop : 0
      );
      return winY;
    };

    lastScrollYRef.current = getScrollOffset();

    return subscribeScroll(() => {
      const y = getScrollOffset();
      const prevY = lastScrollYRef.current;
      const delta = y - prevY;

      setScrolled((prev) => {
        const next = y > 24;
        return prev === next ? prev : next;
      });

      if (y <= 80 || openMenuRef.current !== null || mobileOpenRef.current) {
        setHiddenOnScroll((prev) => (prev ? false : prev));
      } else if (delta > 6) {
        setHiddenOnScroll((prev) => (prev ? prev : true));
      } else if (delta < -4) {
        setHiddenOnScroll((prev) => (prev ? false : prev));
      }

      lastScrollYRef.current = y;

      if (el) {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        const progress =
          docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0;
        el.style.setProperty("--scroll-p", progress.toFixed(4));
      }
    });
  }, [pathname]);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setHiddenOnScroll(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpenMenu(null);
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };

    const onPointerDown = (e: MouseEvent) => {
      if (
        headerRef.current &&
        !headerRef.current.contains(e.target as Node)
      ) {
        setOpenMenu(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  function cancelHoverClose() {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }

  function scheduleHoverClose() {
    cancelHoverClose();
    closeTimerRef.current = window.setTimeout(() => {
      setOpenMenu(null);
    }, 150);
  }

  function handleMenuEnter(menu: MenuKey) {
    cancelHoverClose();
    setOpenMenu(menu);
  }

  const navLinkBase =
    "inline-flex items-center gap-1 py-1.5 text-ui-sm whitespace-nowrap shrink-0 underline-offset-4 decoration-1 transition-[color,opacity] duration-200 cursor-pointer";

  const getToneClass = (active: boolean) => {
    if (isDarkBar) {
      return active
        ? "font-semibold text-[var(--on-dark)] underline decoration-[var(--accent-on-dark)]"
        : "font-medium text-[var(--on-dark)]/85 hover:text-[var(--on-dark)] hover:underline hover:decoration-[var(--on-dark)]/50";
    }
    return active
      ? "font-semibold text-[var(--ink)] underline decoration-[var(--accent)]"
      : "font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] hover:underline hover:decoration-[var(--ink)]/40";
  };

  const getPortalClass = (active: boolean) => {
    if (isDarkBar) {
      return active
        ? "font-semibold text-[var(--accent-on-dark)] underline decoration-[var(--accent-on-dark)]"
        : "font-semibold text-[var(--accent-on-dark)] hover:text-[var(--on-dark)]";
    }
    return active
      ? "font-semibold text-[var(--accent)] underline decoration-[var(--accent)]"
      : "font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] hover:underline hover:decoration-[var(--accent)]/50";
  };

  const barHidden = hiddenOnScroll && !openMenu && !mobileOpen && !searchOpen;

  let headerSurfaceClass =
    "bg-[var(--bg-glass)] backdrop-blur-md border-b border-[var(--border)]";
  if (isHomeTop) {
    headerSurfaceClass =
      "bg-gradient-to-b from-[var(--surface-dark)]/75 to-transparent border-b border-transparent";
  } else if (isDarkBar) {
    headerSurfaceClass =
      "bg-[var(--surface-dark-glass)] backdrop-blur-md border-b border-[var(--border-dark)]";
  }

  return (
    <>
      <header
        ref={headerRef}
        style={{ "--scroll-p": 0 } as React.CSSProperties}
        onMouseLeave={scheduleHoverClose}
        onMouseEnter={cancelHoverClose}
        className={`fixed top-0 inset-x-0 z-40 transition-[transform,opacity,background-color,border-color] duration-300 ease-[var(--ease-out-expo)] ${
          barHidden
            ? "-translate-y-full opacity-0 pointer-events-none"
            : "translate-y-0 opacity-100 pointer-events-auto"
        } ${headerSurfaceClass}`}
      >
        <div className="wrap">
          <div className="h-[72px] sm:h-[76px] flex items-center justify-between gap-8">
            <Link
              href="/"
              aria-label="Tuppaman home"
              className="whitespace-nowrap shrink-0 flex items-center"
            >
              <TuppamanLogo tone={isDarkBar ? "dark" : "light"} size="md" />
            </Link>

            <nav
              aria-label="Main navigation"
              className="hidden md:flex items-center gap-7"
            >
              <button
                type="button"
                aria-expanded={openMenu === "services"}
                aria-controls="header-mega-panel"
                onMouseEnter={() => handleMenuEnter("services")}
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === "services" ? null : "services"
                  )
                }
                className={`${navLinkBase} ${getToneClass(
                  openMenu === "services" || pathname === "/services"
                )}`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-[transform] duration-200 ${
                    openMenu === "services" ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              <button
                type="button"
                aria-expanded={openMenu === "sectors"}
                aria-controls="header-mega-panel"
                onMouseEnter={() => handleMenuEnter("sectors")}
                onClick={() =>
                  setOpenMenu((prev) =>
                    prev === "sectors" ? null : "sectors"
                  )
                }
                className={`${navLinkBase} ${getToneClass(
                  openMenu === "sectors" || pathname === "/project-management"
                )}`}
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-[transform] duration-200 ${
                    openMenu === "sectors" ? "rotate-180" : ""
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>

              <Link
                href="/client-portal"
                onMouseEnter={() => setOpenMenu(null)}
                aria-current={pathname === "/client-portal" ? "page" : undefined}
                className={`${navLinkBase} ${getPortalClass(
                  pathname === "/client-portal"
                )}`}
              >
                Client Portal
              </Link>

              <Link
                href="/about"
                onMouseEnter={() => setOpenMenu(null)}
                aria-current={pathname === "/about" ? "page" : undefined}
                className={`${navLinkBase} ${getToneClass(
                  pathname === "/about"
                )}`}
              >
                Profile
              </Link>

              <Link
                href="/contact"
                onMouseEnter={() => setOpenMenu(null)}
                aria-current={pathname === "/contact" ? "page" : undefined}
                className={`${navLinkBase} ${getToneClass(
                  pathname === "/contact"
                )}`}
              >
                Contact
              </Link>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  setSearchOpen(true);
                }}
                aria-label="Search site"
                className={`inline-flex items-center justify-center w-9 h-9 rounded-full transition-[background-color,color] duration-200 cursor-pointer ${
                  isDarkBar
                    ? "text-[var(--on-dark)] hover:bg-white/15"
                    : "text-[var(--ink)] hover:bg-[var(--surface)]"
                }`}
              >
                <Search className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setOpenMenu(null);
                  openEnquiry("End-to-End Project Management");
                }}
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-ui-sm font-semibold transition-[background-color,color,transform] duration-200 ease-[var(--ease-out-expo)] whitespace-nowrap shrink-0 cursor-pointer ${
                  isDarkBar
                    ? "bg-[var(--bg)] text-[var(--ink)] hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)]"
                    : "bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)]"
                }`}
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className={`md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full transition-[background-color,color] duration-200 cursor-pointer ${
                  isDarkBar
                    ? "text-[var(--on-dark)] hover:bg-white/15"
                    : "text-[var(--ink)] hover:bg-[var(--surface)]"
                }`}
              >
                {mobileOpen ? (
                  <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                ) : (
                  <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {openMenu && (
          <div className="hidden md:block border-t border-[var(--border)] bg-[var(--bg)] backdrop-blur-xl shadow-[0_24px_54px_-18px_rgba(20,7,0,0.18)] animate-stage">
            <div
              id="header-mega-panel"
              onMouseEnter={cancelHoverClose}
              className="wrap py-8 grid grid-cols-12 gap-8 lg:gap-10 items-stretch"
            >
              {openMenu === "sectors" ? (
                <>
                  <div className="col-span-8 flex flex-col justify-between space-y-5">
                    <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                      <p className="font-display text-ui-sm font-semibold text-[var(--ink)]">
                        Industries
                      </p>
                      <span className="text-ui-sm text-[var(--ink-muted)]">
                        Namibia
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                      {SECTORS.map((sector) => (
                        <Link
                          key={sector.id}
                          href={`/project-management#${sector.id}`}
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-center justify-between gap-3 py-2 border-b border-transparent hover:border-[var(--border)] transition-[border-color] duration-150"
                        >
                          <p className="font-display text-ui-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-[color] duration-150 truncate">
                            {sector.name}
                          </p>
                          <ArrowUpRight
                            className="w-4 h-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 rounded-[var(--radius-md)] bg-[var(--surface-dark)] text-[var(--on-dark)] p-6 flex flex-col justify-between space-y-6">
                    <div className="space-y-2.5">
                      <p className="font-display text-heading font-semibold text-[var(--on-dark)] max-w-[14ch]">
                        Independent by design.
                      </p>
                      <p className="text-ui-sm text-[var(--on-dark-muted)] max-w-[32ch]">
                        End-to-end project management across eight Namibian industries.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <Link
                        href="/project-management"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--ink)] transition-[background-color,color] duration-200 hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)]"
                      >
                        <span>All eight industries</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </Link>

                      <div className="pt-3 border-t border-[var(--border-dark)] flex flex-wrap items-center gap-x-5 gap-y-2 text-ui-sm text-[var(--on-dark-muted)]">
                        <a
                          href={`mailto:${SITE_CONTACT.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-[var(--on-dark)] transition-[color] duration-150"
                        >
                          <Mail className="w-3.5 h-3.5 text-[var(--accent-on-dark)]" aria-hidden="true" />
                          <span>{SITE_CONTACT.email}</span>
                        </a>
                        <a
                          href={SITE_CONTACT.phoneHref}
                          className="inline-flex items-center gap-1.5 tabular hover:text-[var(--on-dark)] transition-[color] duration-150"
                        >
                          <Phone className="w-3.5 h-3.5 text-[var(--accent-on-dark)]" aria-hidden="true" />
                          <span>{SITE_CONTACT.phoneDisplay}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <div className="col-span-8 flex flex-col justify-between space-y-5">
                    <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
                      <p className="font-display text-ui-sm font-semibold text-[var(--ink)]">
                        Seven Core Capabilities
                      </p>
                      <span className="text-ui-sm text-[var(--ink-muted)]">
                        Concept to handover
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                      {SERVICE_LINES.map((service) => (
                        <Link
                          key={service.id}
                          href={`/services#${service.id}`}
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-center justify-between gap-3 py-2 border-b border-transparent hover:border-[var(--border)] transition-[border-color] duration-150"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="text-ui-sm font-semibold tabular text-[var(--accent)] shrink-0">
                              {service.step}
                            </span>
                            <p className="font-display text-ui-sm font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-[color] duration-150 truncate">
                              {service.title}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="w-4 h-4 shrink-0 text-[var(--ink-muted)] group-hover:text-[var(--accent)] transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>

                  <div className="col-span-4 rounded-[var(--radius-md)] bg-[var(--surface-dark)] text-[var(--on-dark)] p-6 flex flex-col justify-between space-y-6">
                    <div className="space-y-2.5">
                      <p className="font-display text-heading font-semibold text-[var(--on-dark)] max-w-[14ch]">
                        Where instinct meets precision.
                      </p>
                      <p className="text-ui-sm text-[var(--on-dark-muted)] max-w-[32ch]">
                        Seven core project management capabilities delivered across Namibia.
                      </p>
                    </div>

                    <div className="space-y-4">
                      <Link
                        href="/services"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[var(--bg)] px-5 py-2.5 text-ui-sm font-semibold text-[var(--ink)] transition-[background-color,color] duration-200 hover:bg-[var(--accent)] hover:text-[var(--surface-elevated)]"
                      >
                        <span>Services &amp; packages</span>
                        <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                      </Link>

                      <div className="pt-3 border-t border-[var(--border-dark)] flex flex-wrap items-center gap-x-5 gap-y-2 text-ui-sm text-[var(--on-dark-muted)]">
                        <a
                          href={`mailto:${SITE_CONTACT.email}`}
                          className="inline-flex items-center gap-1.5 hover:text-[var(--on-dark)] transition-[color] duration-150"
                        >
                          <Mail className="w-3.5 h-3.5 text-[var(--accent-on-dark)]" aria-hidden="true" />
                          <span>{SITE_CONTACT.email}</span>
                        </a>
                        <a
                          href={SITE_CONTACT.phoneHref}
                          className="inline-flex items-center gap-1.5 tabular hover:text-[var(--on-dark)] transition-[color] duration-150"
                        >
                          <Phone className="w-3.5 h-3.5 text-[var(--accent-on-dark)]" aria-hidden="true" />
                          <span>{SITE_CONTACT.phoneDisplay}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}

        {mobileOpen && (
          <div className="md:hidden border-t border-[var(--border)] bg-[var(--bg)] backdrop-blur-xl shadow-2xl">
            <div
              id="mobile-navigation"
              className="px-5 py-5 space-y-4 max-h-[calc(100dvh-76px)] overflow-y-auto"
            >
              <nav aria-label="Mobile navigation" className="flex flex-col">
                <div className="border-b border-[var(--border)] py-2">
                  <button
                    type="button"
                    aria-expanded={mobileSection === "services"}
                    onClick={() =>
                      setMobileSection((prev) =>
                        prev === "services" ? null : "services"
                      )
                    }
                    className="w-full flex items-center justify-between py-2 text-body font-semibold text-[var(--ink)] cursor-pointer"
                  >
                    <span>Services</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-[transform] duration-200 ${
                        mobileSection === "services" ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {mobileSection === "services" && (
                    <div className="flex flex-col space-y-2 pb-3 pt-1">
                      {SERVICE_LINES.map((service) => (
                        <Link
                          key={service.id}
                          href={`/services#${service.id}`}
                          onClick={() => setMobileOpen(false)}
                          className="text-ui-sm text-[var(--ink-muted)] py-1"
                        >
                          {service.step}. {service.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="border-b border-[var(--border)] py-2">
                  <button
                    type="button"
                    aria-expanded={mobileSection === "sectors"}
                    onClick={() =>
                      setMobileSection((prev) =>
                        prev === "sectors" ? null : "sectors"
                      )
                    }
                    className="w-full flex items-center justify-between py-2 text-body font-semibold text-[var(--ink)] cursor-pointer"
                  >
                    <span>Industries</span>
                    <ChevronDown
                      className={`w-4 h-4 transition-[transform] duration-200 ${
                        mobileSection === "sectors" ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {mobileSection === "sectors" && (
                    <div className="flex flex-col space-y-2 pb-3 pt-1">
                      {SECTORS.map((sector) => (
                        <Link
                          key={sector.id}
                          href={`/project-management#${sector.id}`}
                          onClick={() => setMobileOpen(false)}
                          className="text-ui-sm text-[var(--ink-muted)] py-1"
                        >
                          {sector.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <Link
                  href="/client-portal"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-body border-b border-[var(--border)] font-semibold text-[var(--accent)]"
                >
                  Client Portal
                </Link>
                <Link
                  href="/about"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-body border-b border-[var(--border)] font-medium text-[var(--ink)]"
                >
                  Company Profile
                </Link>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-body border-b border-[var(--border)] font-medium text-[var(--ink)]"
                >
                  Contact
                </Link>
              </nav>

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openEnquiry("End-to-End Project Management");
                }}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-ui-sm font-semibold text-[var(--bg)] cursor-pointer"
              >
                <span>Start a project</span>
                <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </header>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
