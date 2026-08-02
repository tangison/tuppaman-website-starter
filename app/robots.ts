import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  // This build is set to noindex, nofollow until production launch authority
  // and verified content are supplied. The sitemap is still referenced so
  // crawlers can discover the route structure when the policy is relaxed.
  return {
    rules: [
      {
        userAgent: "*",
        disallow: "/",
      },
    ],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
