import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { SITE_CONFIG } from "@/data/site";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const siteOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : SITE_CONFIG.url;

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
    <html lang="id" className={`${jakarta.variable} ${playfair.variable}`}>
      <body className="min-h-screen flex flex-col bg-surface text-ink overflow-x-hidden">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
