import type { Metadata, Viewport } from "next";
import { Archivo_Narrow, Manrope } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { site } from "@/lib/site";

const display = Archivo_Narrow({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-archivo-narrow",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  description: site.description,
  areaServed: "Namibia",
  knowsAbout: [
    "Farming & Agriculture",
    "Agro-Processing & Manufacturing",
    "Agricultural Technology",
    "ICT",
    "Research & Development",
    "Consulting & Training",
    "Supply of Goods & Services",
  ],
  founder: {
    "@type": "Person",
    name: "Tangi Iigonda",
    jobTitle: "Chief Executive Officer",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  inLanguage: "en",
  publisher: { "@type": "Organization", name: site.name },
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Engineered Agriculture`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name }, { name: "Tangison Studio", url: site.studioCredit.href }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "Tuppaman",
    "Namibia agriculture",
    "agribusiness",
    "agricultural technology",
    "aquaponics",
    "animal feed",
    "precision farming",
    "irrigation",
    "agro-processing",
    "ICT",
    "research and development",
    "consulting and training",
    "supply of goods and services",
  ],
  robots: {
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Engineered Agriculture`,
    description: site.description,
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Engineered Agriculture`,
    description: site.description,
  },
  icons: {
    icon: [
      { url: "/assets/webp/logos/tuppaman-wolf-symbol-transparent.webp", type: "image/webp" },
      { url: "/assets/logos/tuppaman-wolf-symbol-transparent.png", type: "image/png" },
    ],
    shortcut: ["/assets/logos/tuppaman-wolf-symbol-transparent.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf7ef" },
    { media: "(prefers-color-scheme: dark)", color: "#1d1b17" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body className="font-body antialiased grain-overlay">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
