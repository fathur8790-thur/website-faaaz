import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { DESTINATIONS } from "@/data/destinations";
import { ArrowRightLine, ArrowUpRightLine } from "./EditorialPrimitives";

export default function Footer() {
  const year = new Date().getFullYear();
  const popularDestinations = DESTINATIONS.slice(0, 6);

  return (
    <footer
      id="top-footer"
      className="surface-gradient-night relative z-10 text-cream overflow-hidden"
    >
      {/* Dusk Photographic Horizon Opening */}
      <div className="relative z-10 h-56 sm:h-72 lg:h-80 w-full overflow-hidden">
        <Image
          src="/images/hero/hero-bromo.webp"
          alt="Senja di Pegunungan Nusantara, Faaz Wisata"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0b1918]/35 via-[#101c1b]/55 to-[#101c1b]"
        />
        <div className="relative z-10 max-w-[1440px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex items-end pb-6 sm:pb-8">
          <p
            aria-hidden="true"
            className="font-editorial text-[clamp(3.2rem,11vw,9.5rem)] leading-[0.84] tracking-[-0.03em] text-cream/95 select-none"
          >
            Faaz Wisata
          </p>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-24 sm:pb-14 border-t border-hairline-dark">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-hairline-dark">
          {/* Brand Mission */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-11 w-11 rounded-full bg-cream p-1">
                <Image
                  src="/images/logo.png"
                  alt={`Logo ${SITE_CONFIG.name}`}
                  fill
                  sizes="44px"
                  className="object-contain p-0.5"
                />
              </div>
              <div>
                <p className="font-editorial text-xl text-cream">
                  {SITE_CONFIG.name}
                </p>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit">
                  {SITE_CONFIG.legalName}
                </p>
              </div>
            </div>

            <p className="text-[15px] text-night-muted leading-relaxed max-w-[36ch]">
              Perjalanan Nusantara yang terencana, hangat, dan tanpa repot, mulai
              dari transportasi, akomodasi, hingga pemandu berpengalaman.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={buildWhatsAppUrl(
                  "Halo Faaz Wisata, saya ingin konsultasi paket perjalanan wisata."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-10 px-4 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink text-xs font-semibold border border-hairline-dark transition-colors focus-editorial"
              >
                <span>WhatsApp</span>
                <ArrowUpRightLine className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink text-xs font-semibold border border-hairline-dark transition-colors focus-editorial"
              >
                <span>Instagram</span>
              </a>
              <a
                href={SITE_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 h-10 px-4 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink text-xs font-semibold border border-hairline-dark transition-colors focus-editorial"
              >
                <span>TikTok</span>
              </a>
            </div>
          </div>

          {/* Navigasi */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta-lit mb-4">
              Navigasi
            </h3>
            <ul className="space-y-2.5 text-[15px]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-night-muted hover:text-cream transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/daftar"
                  className="text-cream font-semibold hover:text-terracotta-lit transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Rencanakan Trip</span>
                  <ArrowUpRightLine className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Destinasi */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta-lit mb-4">
              Destinasi Populer
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-[15px]">
              {popularDestinations.map((dest) => (
                <li key={dest.slug}>
                  <Link
                    href={`/destinasi/${dest.slug}`}
                    className="text-night-muted hover:text-cream transition-colors"
                  >
                    {dest.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div className="lg:col-span-3 space-y-3 text-[15px]">
            <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta-lit mb-4">
              Hubungi Kami
            </h3>
            <p className="text-night-muted">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-night-muted/70">
                WhatsApp
              </span>
              <a
                href={buildWhatsAppUrl(
                  "Halo Faaz Wisata, saya ingin bertanya tentang paket wisata."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="text-cream hover:text-terracotta-lit transition-colors font-medium"
              >
                {SITE_CONFIG.whatsappDisplay}
              </a>
            </p>
            <p className="text-night-muted">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-night-muted/70">
                Email
              </span>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-cream hover:text-terracotta-lit transition-colors break-all"
              >
                {SITE_CONFIG.email}
              </a>
            </p>
            <p className="text-night-muted">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-night-muted/70">
                Jam Layanan
              </span>
              <span className="text-cream">{SITE_CONFIG.operatingHours}</span>
            </p>
          </div>
        </div>

        {/* Bottom Legal Row + Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-night-muted sm:pr-48">
          <p>
            &copy; {year} {SITE_CONFIG.legalName}. Seluruh hak cipta dilindungi.
          </p>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-cream hover:text-terracotta-lit font-semibold transition-colors focus-editorial"
          >
            <span>Kembali ke atas</span>
            <ArrowRightLine className="w-4 h-4 -rotate-90" />
          </a>
        </div>
      </div>
    </footer>
  );
}
