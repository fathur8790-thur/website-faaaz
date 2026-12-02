import type { Metadata, Viewport } from "next";
import { Figtree, Gloock } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SITE_CONFIG } from "@/data/site";

const figtree = Figtree({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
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
    default: `${SITE_CONFIG.name} — Tour & Travel Nusantara Terpercaya`,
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
    title: `${SITE_CONFIG.name} — Tour & Travel Nusantara Terpercaya`,
    description: SITE_CONFIG.description,
    type: "website",
    locale: "id_ID",
    siteName: SITE_CONFIG.name,
    images: [
      {
        url: "/images/hero/hero-bromo.webp",
        width: 1920,
        height: 1080,
        alt: "Faaz Wisata — Jelajahi Keindahan Nusantara",
      },
    ],
  },
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${figtree.variable} ${gloock.variable}`}>
      <body className="min-h-screen flex flex-col text-ink overflow-x-clip relative">
        {/* Seamless tactile grain overlay across the continuous page gradient */}
        <div aria-hidden="true" className="grain-canvas-overlay" />
        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
