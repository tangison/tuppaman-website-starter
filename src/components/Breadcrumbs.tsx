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
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
