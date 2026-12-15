import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.APP_URL || "https://tuppaman.tangison.com";
  return [
    { url: `${baseUrl}/`, changeFrequency: "monthly", priority: 1.0 },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/services`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${baseUrl}/project-management`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/client-portal`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${baseUrl}/brand`, changeFrequency: "monthly", priority: 0.65 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.75 },
  ];
}
