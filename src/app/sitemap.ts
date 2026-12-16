import type { MetadataRoute } from "next";
import { getCanonicalBaseUrl } from "@/lib/machineReadable";

const LAST_MODIFIED = new Date("2026-12-16T00:00:00Z");

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getCanonicalBaseUrl(process.env.APP_URL);
  return [
    { url: `${baseUrl}/`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 1.0 },
    { url: `${baseUrl}/services`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/project-management`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/about`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/contact`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/client-portal`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/brand`, lastModified: LAST_MODIFIED, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/privacy`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.4 },
    { url: `${baseUrl}/cookies`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.35 },
    { url: `${baseUrl}/accessibility`, lastModified: LAST_MODIFIED, changeFrequency: "yearly", priority: 0.35 },
  ];
}
