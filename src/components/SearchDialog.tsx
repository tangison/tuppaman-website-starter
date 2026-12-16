"use client";

import { useRouter } from "next/navigation";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight, Search, X } from "lucide-react";
import {
  COMPANY_IDENTITY,
  DELIVERY_SEQUENCE,
  ENTRY_PACKAGES,
  SECTORS,
  SERVICE_LINES,
  SITE_CONTACT,
} from "@/data/tuppaman";

interface SearchEntry {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
}

interface SearchDialogProps {
  open: boolean;
  onClose: () => void;
}

export function SearchDialog({ open, onClose }: SearchDialogProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);

  const index = useMemo<SearchEntry[]>(() => {
    const pages: SearchEntry[] = [
      {
        id: "page-home",
        category: "Page",
        title: "Home",
        subtitle: "Independent project management from concept to operation",
        href: "/",
        keywords: "home tuppaman walvis bay erongo namibia overview",
      },
      {
        id: "page-services",
        category: "Page",
        title: "Services & Packages",
        subtitle: "Seven project management capabilities and entry mandates",
        href: "/services",
        keywords: "services development planning procurement execution controls recovery handover packages",
      },
      {
        id: "page-industries",
        category: "Page",
        title: "Industries",
        subtitle: "Eight Namibian industries from concept to operation",
        href: "/project-management",
        keywords: "industries agriculture manufacturing technology construction logistics energy tourism enterprise",
      },
      {
        id: "page-portal",
        category: "Page",
        title: "Client Portal (Coming Soon)",
        subtitle: "Upcoming live project budget, progress, and decision workspace",
        href: "/client-portal",
        keywords: "client portal login dashboard reports coming soon",
      },
      {
        id: "page-about",
        category: "Profile",
        title: "Company Profile & Capability Statement",
        subtitle: "AI-first corporate profile, governance, divisions, Tangison & Mendozer partners",
        href: "/about",
        keywords: "company profile capability statement ai-first vision mission tangison mendozer partnership divisions namibia pdf 2027",
      },
      {
        id: "page-brand",
        category: "Brand Kit",
        title: "Email & Brand Kit (tpm.tangison.com)",
        subtitle: "Live HTML email stationery, Tuppaman Crimson palette, and partner lockups",
        href: "/brand",
        keywords: "email brand kit tpm.tangison.com contact@tpm.tangison.com palette swatches stationery",
      },
      {
        id: "page-partners",
        category: "Partners",
        title: "Tangison Technologies × Mendozer Investments",
        subtitle: "Strategic delivery partners across enterprise ICT, cooling, logistics, and construction",
        href: "/about#partnership",
        keywords: "tangison mendozer investments partners strategic alliance",
      },
      {
        id: "doc-capability-pdf",
        category: "PDF",
        title: "Capability Statement (2027 PDF)",
        subtitle: "16-page company profile and capability dossier",
        href: COMPANY_IDENTITY.capabilityStatementPdf,
        keywords: "pdf download capability statement company profile 2027 document",
      },
      {
        id: "page-contact",
        category: "Page",
        title: `Contact & Readiness Assessment (${SITE_CONTACT.phoneDisplay})`,
        subtitle: `${SITE_CONTACT.email} · ${SITE_CONTACT.baseRegion}`,
        href: "/contact",
        keywords: `contact phone email assessment ${SITE_CONTACT.phoneDisplay} ${SITE_CONTACT.email}`,
      },
    ];

    const serviceItems: SearchEntry[] = SERVICE_LINES.map((s) => ({
      id: `svc-${s.id}`,
      category: "Service",
      title: `${s.step}. ${s.title}`,
      subtitle: s.purpose,
      href: `/services#${s.id}`,
      keywords: `${s.title} ${s.purpose} ${s.description} ${s.includes.join(" ")}`,
    }));

    const packageItems: SearchEntry[] = ENTRY_PACKAGES.map((p) => ({
      id: `pkg-${p.id}`,
      category: "Package",
      title: `${p.name} (${p.feeGuide})`,
      subtitle: p.idealFor,
      href: "/services#packages",
      keywords: `${p.name} ${p.feeGuide} ${p.idealFor} ${p.deliverables.join(" ")}`,
    }));

    const sectorItems: SearchEntry[] = SECTORS.map((sec) => ({
      id: `sec-${sec.id}`,
      category: "Industry",
      title: sec.name,
      subtitle: `${sec.tier} · ${sec.deliverable}`,
      href: `/project-management#${sec.id}`,
      keywords: `${sec.name} ${sec.tier} ${sec.manage} ${sec.deliverable}`,
    }));

    const stageItems: SearchEntry[] = DELIVERY_SEQUENCE.map((st) => ({
      id: `stg-${st.step}`,
      category: "Methodology",
      title: `${st.step}. ${st.title}`,
      subtitle: `Client receives: ${st.clientReceives}`,
      href: "/project-management#delivery-sequence",
      keywords: `${st.title} ${st.description} ${st.clientReceives}`,
    }));

    return [...pages, ...serviceItems, ...packageItems, ...sectorItems, ...stageItems];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 8);
    const terms = q.split(/\s+/);
    return index.filter((entry) => {
      const hay = `${entry.title} ${entry.subtitle} ${entry.category} ${entry.keywords}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [index, query]);

  useEffect(() => {
    if (!open) return;
    setQuery("");
    setSelectedIndex(0);
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus());
    document.body.style.overflow = "hidden";
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  function navigateTo(href: string) {
    onClose();
    if (href.endsWith(".pdf")) {
      window.location.assign(href);
      return;
    }
    router.push(href);
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
    } else if (e.key === "Enter" && results[selectedIndex]) {
      e.preventDefault();
      navigateTo(results[selectedIndex].href);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 p-4 bg-[var(--surface-dark)]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Search Tuppaman site"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        onKeyDown={handleKeyDown}
        className="w-full max-w-2xl rounded-[var(--radius-lg)] border border-[var(--border)] bg-[var(--bg)] shadow-2xl overflow-hidden animate-stage"
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[var(--border)] bg-[var(--surface-elevated)]">
          <Search className="w-4 h-4 text-[var(--accent)] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search capabilities, industries, profile, portal..."
            className="w-full bg-transparent text-body text-[var(--ink)] placeholder:text-[var(--ink-muted)]/70 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[var(--border)] text-[var(--ink)] transition-[background-color,color] duration-150 hover:bg-[var(--ink)] hover:text-[var(--on-dark)] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-[var(--border)]">
          {results.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <p className="font-display text-body font-semibold text-[var(--ink)]">
                No matching items found
              </p>
              <p className="text-ui-sm text-[var(--ink-muted)]">
                Try &ldquo;planning&rdquo;, &ldquo;agriculture&rdquo;, &ldquo;recovery&rdquo;, or &ldquo;portal&rdquo;.
              </p>
            </div>
          ) : (
            results.map((item, idx) => {
              const active = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => navigateTo(item.href)}
                  className={`w-full px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-[background-color] duration-150 cursor-pointer ${
                    active ? "bg-[var(--surface)]" : "hover:bg-[var(--surface)]/60"
                  }`}
                >
                  <div className="space-y-0.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-ui-sm font-semibold text-[var(--accent)] shrink-0">
                        {item.category}
                      </span>
                      <span className="text-[var(--ink-muted)]/40" aria-hidden="true">
                        ·
                      </span>
                      <p className="font-display text-body font-semibold text-[var(--ink)] truncate">
                        {item.title}
                      </p>
                    </div>
                    <p className="text-ui-sm text-[var(--ink-muted)] truncate">
                      {item.subtitle}
                    </p>
                  </div>
                  <ArrowUpRight
                    className={`w-4 h-4 shrink-0 transition-[color,transform] duration-150 ${
                      active ? "text-[var(--accent)] translate-x-0.5 -translate-y-0.5" : "text-[var(--ink-muted)]"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })
          )}
        </div>

        <div className="px-5 py-3 border-t border-[var(--border)] bg-[var(--surface)]/60 flex items-center justify-between text-ui-sm text-[var(--ink-muted)]">
          <span>{results.length} matching items</span>
          <span>Call {SITE_CONTACT.phoneDisplay} · {SITE_CONTACT.email}</span>
        </div>
      </div>
    </div>
  );
}
