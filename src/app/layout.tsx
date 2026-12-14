import type { Metadata, Viewport } from "next";
import { Figtree, Gloock } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import JsonLd from "@/components/JsonLd";
import { SITE_CONFIG } from "@/data/site";

const figtree = Figtree({
  subsets: ["latin"],
  variable: "--font-figtree",
  display: "swap",
});

const gloock = Gloock({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-gloock",
  display: "swap",
});

const siteOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : SITE_CONFIG.url;

export const viewport: Viewport = {
  themeColor: "#F6F1E8",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: `${SITE_CONFIG.name} | Tour & Travel Nusantara Terpercaya`,
    template: `%s | ${SITE_CONFIG.name}`,
  },
  description: SITE_CONFIG.description,
  keywords: [
    "Faaz Wisata",
    "Faaz Tour and Travel",
    "paket wisata Indonesia",
    "open trip Bromo",
    "paket tour Bali",
    "study tour Yogyakarta",
    "private trip Dieng",
    "corporate gathering",
  ],
  openGraph: {
    title: `${SITE_CONFIG.name} | Tour & Travel Nusantara Terpercaya`,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "id_ID",
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Faaz Wisata, Tour & Travel Nusantara Terpercaya",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_CONFIG.name} | Tour & Travel Nusantara Terpercaya`,
    description: SITE_CONFIG.description,
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icons/icon-16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/icon-32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const travelAgencySchema = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: SITE_CONFIG.name,
  legalName: SITE_CONFIG.legalName,
  url: siteOrigin,
  logo: `${siteOrigin}/icons/icon-512.png`,
  image: `${siteOrigin}/og-image.png`,
  description: SITE_CONFIG.description,
  telephone: SITE_CONFIG.whatsappDisplay,
  email: SITE_CONFIG.email,
  areaServed: ["Jawa", "Bali", "Indonesia"],
  sameAs: [SITE_CONFIG.instagramUrl, SITE_CONFIG.tiktokUrl],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:00",
      closes: "21:00",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${figtree.variable} ${gloock.variable}`}>
      <body className="min-h-screen flex flex-col text-ink overflow-x-clip relative">
        <JsonLd data={travelAgencySchema} />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:inline-flex focus:items-center focus:h-11 focus:px-5 focus:rounded-full focus:bg-ink focus:text-cream focus:text-sm focus:font-semibold focus:shadow-lg focus-editorial"
        >
          Lewati ke konten utama
        </a>
        {/* Seamless tactile grain overlay across the continuous page gradient */}
        <div aria-hidden="true" className="grain-canvas-overlay" />
        <Navbar />
        <main id="main-content" tabIndex={-1} className="flex-1 relative z-10 focus:outline-none">
          {children}
        </main>
        <Footer />
        <FloatingWhatsApp />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
