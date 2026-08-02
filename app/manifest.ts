import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fbf7ef",
    theme_color: "#14130f",
    icons: [
      {
        src: "/assets/logos/tuppaman-wolf-symbol-transparent.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/webp/logos/tuppaman-wolf-symbol-transparent.webp",
        sizes: "512x512",
        type: "image/webp",
        purpose: "any",
      },
    ],
    categories: ["agriculture", "business", "technology"],
  };
}
