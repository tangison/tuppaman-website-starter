import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Manrope } from "next/font/google";
import "./globals.css";
import { EnquiryProvider } from "@/components/EnquiryProvider";
import { NavigationProgress } from "@/components/NavigationProgress";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { JsonLdGraph } from "@/components/JsonLdGraph";
import { PrivacyConsentNotice } from "@/components/PrivacyConsentNotice";
import { getCanonicalBaseUrl } from "@/lib/machineReadable";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
    { media: "(prefers-color-scheme: dark)", color: "#140700" },
  ],
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const canonicalBase = getCanonicalBaseUrl(process.env.APP_URL);

export const metadata: Metadata = {
  metadataBase: new URL(canonicalBase),
  title: {
    default: "Tuppaman: AI-First Independent Project Management & Delivery",
    template: "%s | Tuppaman",
  },
  description:
    "AI-first independent Namibian project management and delivery company led by Tangi Iigonda. Where instinct meets precision.",
  alternates: {
    canonical: "/",
    languages: {
      "en-NA": "/",
      "x-default": "/",
    },
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/assets/aistudio/wolf_icon_d027f6e4.png", type: "image/png" },
    ],
    apple: [{ url: "/assets/aistudio/wolf_icon_d027f6e4.png", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_NA",
    siteName: "Tuppaman",
    title: "Tuppaman: AI-First Project Management & Delivery",
    description:
      "AI-first independent Namibian project management and delivery company. From concept to completion, managed with precision.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Tuppaman: AI-First Independent Project Management & Delivery across Namibia",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tuppaman: AI-First Project Management & Delivery",
    description:
      "AI-first independent Namibian project management and delivery company. Where instinct meets precision.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-NA"
      className={`${plusJakartaSans.variable} ${manrope.variable}`}
    >
      <body className="min-h-screen flex flex-col">
        <JsonLdGraph />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-[var(--ink)] focus:px-4 focus:py-2 focus:text-ui-sm focus:font-semibold focus:text-[var(--on-dark)]"
        >
          Skip to content
        </a>
        <EnquiryProvider>
          <NavigationProgress />
          <SiteHeader />
          <main id="main" tabIndex={-1} className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </EnquiryProvider>
        <PrivacyConsentNotice />
      </body>
    </html>
  );
}
