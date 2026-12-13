import Link from "next/link";
import Image from "next/image";
import { NAV_LINKS, SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import { DESTINATIONS } from "@/data/destinations";
import { ArrowRightLine, ArrowUpRightLine } from "./EditorialPrimitives";
import { BackToTopButton, CopyActionButton } from "./MicroInteractions";

export default function Footer() {
  const year = new Date().getFullYear();
  const popularDestinations = DESTINATIONS.slice(0, 6);

  return (
    <footer
      id="top-footer"
      className="surface-gradient-night relative z-10 text-cream overflow-hidden"
    >
      {/* Main Footer Grid */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-14 sm:pt-16 pb-24 md:pb-14">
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

            <p className="text-base text-night-muted leading-relaxed max-w-[36ch] text-pretty-editorial">
              Perjalanan Nusantara yang terencana, hangat, dan tanpa repot, mulai
              dari transportasi, akomodasi, hingga pemandu berpengalaman.
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={buildWhatsAppUrl(
                  "Halo Faaz Wisata, saya ingin konsultasi paket perjalanan wisata."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-2 h-11 px-4 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink text-xs font-semibold border border-hairline-dark transition-colors focus-editorial"
              >
                <span>WhatsApp</span>
                <ArrowUpRightLine className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 h-11 px-4 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink text-xs font-semibold border border-hairline-dark transition-colors focus-editorial"
              >
                <span>Instagram</span>
                <ArrowUpRightLine className="w-3.5 h-3.5" />
              </a>
              <a
                href={SITE_CONFIG.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press inline-flex items-center gap-1.5 h-11 px-4 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink text-xs font-semibold border border-hairline-dark transition-colors focus-editorial"
              >
                <span>TikTok</span>
                <ArrowUpRightLine className="w-3.5 h-3.5" />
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
            <div className="text-night-muted">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-night-muted/70">
                WhatsApp
              </span>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <a
                  href={buildWhatsAppUrl(
                    "Halo Faaz Wisata, saya ingin bertanya tentang paket wisata."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream underline decoration-cream/35 underline-offset-4 hover:text-terracotta-lit hover:decoration-terracotta-lit transition-colors font-medium focus-editorial"
                >
                  {SITE_CONFIG.whatsappDisplay}
                </a>
                <CopyActionButton
                  text={SITE_CONFIG.whatsappDisplay}
                  label="nomor WhatsApp"
                  variant="dark"
                />
              </div>
            </div>
            <div className="text-night-muted">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-night-muted/70">
                Email
              </span>
              <div className="mt-1 flex flex-wrap items-center gap-2">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-cream underline decoration-cream/35 underline-offset-4 hover:text-terracotta-lit hover:decoration-terracotta-lit transition-colors break-all focus-editorial"
                >
                  {SITE_CONFIG.email}
                </a>
                <CopyActionButton
                  text={SITE_CONFIG.email}
                  label="alamat email"
                  variant="dark"
                />
              </div>
            </div>
            <p className="text-night-muted">
              <span className="block text-[11px] uppercase tracking-[0.12em] text-night-muted/70">
                Jam Layanan
              </span>
              <span className="text-cream">{SITE_CONFIG.operatingHours}</span>
            </p>
          </div>
        </div>

        {/* Bottom Legal Row + Back to Top */}
        <div className="pt-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 text-xs text-night-muted md:pr-48">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
              &copy; {year} {SITE_CONFIG.legalName}. Seluruh hak cipta dilindungi.
            </p>
            <span aria-hidden="true" className="hidden sm:inline text-night-muted/40">
              &bull;
            </span>
            <Link
              href="/privasi"
              className="text-night-muted hover:text-cream underline underline-offset-4 decoration-night-muted/40 hover:decoration-cream transition-colors focus-editorial"
            >
              Kebijakan Privasi
            </Link>
          </div>
          <BackToTopButton className="inline-flex items-center gap-2 text-cream hover:text-terracotta-lit font-semibold transition-colors focus-editorial rounded-full py-1">
            <span>Kembali ke atas</span>
            <ArrowRightLine className="w-4 h-4 -rotate-90" />
          </BackToTopButton>
        </div>
      </div>
    </footer>
  );
}
