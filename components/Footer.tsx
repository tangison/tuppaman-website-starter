import Link from "next/link";
import { site } from "@/lib/site";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="surface-paper border-t border-line-light">
      <div className="max-w-[1440px] mx-auto px-[clamp(24px,6vw,96px)] py-12 grid gap-9 md:grid-cols-[1fr_auto_auto] items-start md:items-center text-[12px]">
        <div className="flex flex-col gap-4">
          <Link href="/" aria-label="Tuppaman home" className="inline-block">
            <Logo width={160} />
          </Link>
          <p className="text-muted leading-relaxed max-w-xs">
            Agricultural systems, technology and execution for Namibia.
          </p>
        </div>
        <nav aria-label="Footer routes" className="flex flex-col gap-1">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-bronze-deep transition-colors w-fit min-h-[24px] inline-flex items-center py-1"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <nav aria-label="Legal and system routes" className="flex flex-col gap-1">
          {site.legalNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-bronze-deep transition-colors w-fit min-h-[24px] inline-flex items-center py-1"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="max-w-[1440px] mx-auto px-[clamp(24px,6vw,96px)] py-6 border-t border-line-light flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between text-[12px] text-muted">
        <p className="tabular">
          © {year} Tuppaman. All rights reserved.
        </p>
        <a
          href={site.studioCredit.href}
          className="underline underline-offset-4 hover:text-bronze-deep transition-colors min-h-[24px] inline-flex items-center py-1"
          rel="noopener noreferrer"
        >
          {site.studioCredit.label}
        </a>
      </div>
    </footer>
  );
}
