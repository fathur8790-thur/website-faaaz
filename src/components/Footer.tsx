import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Clock, Phone, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { DESTINATIONS } from "@/data/destinations";

export default function Footer() {
  const year = new Date().getFullYear();
  const popularDestinations = DESTINATIONS.slice(0, 6);

  return (
    <footer className="bg-brand-900 text-white relative overflow-hidden">
      {/* Subtle decorative radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-brand-600/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-gold-500/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="relative h-12 w-12 rounded-full bg-white p-1 shadow-md">
                <Image
                  src="/images/logo.png"
                  alt={`Logo ${SITE_CONFIG.name}`}
                  fill
                  sizes="48px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <p className="text-xl font-extrabold tracking-tight text-white">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-xs font-medium tracking-wider uppercase text-brand-200">
                  {SITE_CONFIG.legalName}
                </p>
              </div>
            </Link>

            <p className="text-sm text-brand-100/80 leading-relaxed max-w-sm">
              Sahabat perjalanan wisata Anda menjelajahi destinasi terbaik di
              Indonesia dengan layanan transportasi, akomodasi, konsumsi, dan
              pemandu profesional.
            </p>

            {/* Social Media */}
            <div className="flex items-center gap-3 pt-1">
              <a
                href={buildWhatsAppUrl(
                  "Halo Faaz Wisata, saya ingin konsultasi paket perjalanan wisata."
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Faaz Wisata"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-emerald-500 text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.77.46 3.49 1.34 5.01L2 22l5.13-1.34A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.24.68-1.41 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.14-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
                </svg>
              </a>

              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Faaz Wisata"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-pink-600 text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zm0 10.162a3.999 3.999 0 1 1 0-7.998 3.999 3.999 0 0 1 0 7.998zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
                </svg>
              </a>

              <a
                href={SITE_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok Faaz Wisata"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-neutral-950 text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              </a>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                aria-label="Email Faaz Wisata"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gold-500 text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-brand-100/80 hover:text-white transition-colors inline-flex items-center gap-1 group"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/daftar"
                  className="text-sm text-gold-400 hover:text-gold-100 font-semibold transition-colors inline-flex items-center gap-1"
                >
                  <span>Rencanakan Trip</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Destinations */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
              Destinasi Populer
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5">
              {popularDestinations.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    href={`/destinasi/${dest.slug}`}
                    className="text-sm text-brand-100/80 hover:text-white transition-colors"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gold-400 mb-4">
              Hubungi Kami
            </h3>
            <ul className="space-y-3 text-sm text-brand-100/85">
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <a
                  href={buildWhatsAppUrl("Halo Faaz Wisata, saya ingin bertanya tentang paket wisata.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {SITE_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.operatingHours}</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>Layanan Wisata {SITE_CONFIG.baseLocation}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-brand-200/70">
          <p>
            &copy; {year} {SITE_CONFIG.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <p>Didesain untuk kenyamanan perjalanan wisata Nusantara Anda.</p>
        </div>
      </div>
    </footer>
  );
}
