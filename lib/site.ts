export const site = {
  name: "Tuppaman",
  tagline: "Where instinct meets precision.",
  description:
    "Agricultural systems, technology and delivery in Namibia. Tuppaman connects farming, manufacturing, research and operational execution into one operating model.",
  url: "https://tuppaman.com",
  studioCredit: {
    label: "Made by Tangison Studio",
    href: "https://studio.tangison.com",
  },
  nav: [
    { label: "About", href: "/about" },
    { label: "Technology", href: "/technology" },
    { label: "Solutions", href: "/solutions" },
    { label: "Insights", href: "/insights" },
    { label: "Contact", href: "/contact" },
  ],
  legalNav: [
    { label: "Privacy", href: "/privacy" },
    { label: "Terms", href: "/terms" },
    { label: "Sitemap", href: "/sitemap" },
    { label: "Brand", href: "/brand" },
  ],
};

export type SiteConfig = typeof site;
