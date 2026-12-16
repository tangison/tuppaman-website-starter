import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { getCanonicalBaseUrl } from "@/lib/machineReadable";

export interface BreadcrumbItem {
  label: string;
  href: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  currentLabel: string;
  currentPath: string;
}

export function Breadcrumbs({
  items,
  currentLabel,
  currentPath,
}: BreadcrumbsProps) {
  const baseUrl = getCanonicalBaseUrl(process.env.APP_URL);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      ...items.map((item, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: item.label,
        item: `${baseUrl}${item.href}`,
      })),
      {
        "@type": "ListItem",
        position: items.length + 1,
        name: currentLabel,
        item: `${baseUrl}${currentPath}`,
      },
    ],
  };

  return (
    <div className="border-b border-[var(--border)] bg-[var(--bg)]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <nav
        aria-label="Breadcrumb"
        className="wrap py-3 flex flex-wrap items-center gap-1.5 text-ui-sm text-[var(--ink-muted)]"
      >
        {items.map((item) => (
          <span key={item.href} className="inline-flex items-center gap-1.5">
            <Link
              href={item.href}
              className="hover:text-[var(--ink)] underline decoration-transparent hover:decoration-[var(--border)] underline-offset-4 transition-[color] duration-150"
            >
              {item.label}
            </Link>
            <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          </span>
        ))}
        <span aria-current="page" className="font-medium text-[var(--ink)]">
          {currentLabel}
        </span>
      </nav>
    </div>
  );
}
