import type { MetadataRoute } from "next";
import { capabilities } from "@/lib/capabilities";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const primary: MetadataRoute.Sitemap = [
    { url: `${site.url}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${site.url}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/solutions`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${site.url}/technology`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${site.url}/insights`, lastModified: now, changeFrequency: "weekly", priority: 0.5 },
    { url: `${site.url}/contact`, lastModified: now, changeFrequency: "yearly", priority: 0.7 },
    { url: `${site.url}/brand`, lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: `${site.url}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/terms`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
    { url: `${site.url}/sitemap`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];

  const capabilityRoutes: MetadataRoute.Sitemap = capabilities.map((capability) => ({
    url: `${site.url}/solutions/${capability.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  // The /insights/[slug] route is a structural preview only and is not included
  // because it carries noindex, nofollow. Article routes will be added here
  // once verified content is published.

  return [...primary, ...capabilityRoutes];
}
