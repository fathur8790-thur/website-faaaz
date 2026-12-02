import Link from "next/link";
import Image from "next/image";
import {
  SERVICES,
  STATS,
  BOOKING_STEPS,
  TESTIMONIALS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/site";
import QuickTripFinder from "@/components/QuickTripFinder";
import HomeDestinationsSection from "@/components/HomeDestinationsSection";
import PackageExplorer from "@/components/PackageExplorer";
import GalleryGrid from "@/components/GalleryGrid";
import FaqAccordion from "@/components/FaqAccordion";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  HairlineGridBackdrop,
  SectionHead,
  StarOrnament,
} from "@/components/EditorialPrimitives";

const MARQUEE_WORDS = [
  "Open Trip",
  "Private Trip",
  "Corporate Gathering",
  "Study Tour",
  "Religi Tour",
  "Family Gathering",
  "Outbond",
  "Honeymoon",
];

export default function HomePage() {
  const consultWaUrl = buildWhatsAppUrl(
    "Halo Faaz Wisata! Saya ingin berkonsultasi mengenai rencana perjalanan wisata."
  );

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[94svh] flex flex-col justify-end pt-28 pb-8 sm:pb-12 overflow-hidden bg-night">
        <Image
          src="/images/hero/hero-bromo.webp"
          alt="Panorama Matahari Terbit Gunung Bromo Indonesia — Faaz Wisata"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Warm editorial scrims (radial + directional bottom/left) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0f2927]/50 via-[#140c06]/25 to-[#111a19]/88"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(closest-side,rgba(15,28,26,0.52),rgba(15,28,26,0))]"
        />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-12">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2.5 rounded-full bg-cream/15 backdrop-blur-md border border-cream/35 px-4 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] text-cream mb-6">
              <StarOrnament size={10} variant="dark" />
              <span>Faaz Tour &amp; Travel &bull; Wisata Nusantara</span>
            </div>

            <h1 className="font-editorial text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.025em] text-cream drop-shadow-[0_14px_40px_rgba(15,28,26,0.45)]">
              Jelajahi Indonesia dengan perjalanan yang tenang.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-cream/90 leading-relaxed max-w-[46ch] drop-shadow-[0_2px_20px_rgba(15,28,26,0.5)]">
              Transportasi, akomodasi, konsumsi, dan pemandu berpengalaman
              disiapkan dalam satu koordinasi yang rapi.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/destinasi"
                className="inline-flex items-center gap-2.5 h-11 px-6 rounded-full bg-cream hover:bg-white text-ink font-semibold text-[15px] shadow-[0_12px_30px_rgba(15,28,26,0.22)] transition-all duration-200 hover:-translate-y-px focus-editorial"
              >
                <span>Eksplor Destinasi</span>
                <ArrowRightLine className="w-4 h-4" />
              </Link>

              <a
                href={consultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 h-11 px-4 rounded-full bg-night/45 backdrop-blur-md border border-cream/30 text-cream font-semibold text-[15px] hover:bg-night/65 transition-colors focus-editorial"
              >
                <span>Konsultasi WhatsApp</span>
                <ArrowUpRightLine className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Quick Trip Finder */}
          <div className="mt-9 sm:mt-12">
            <QuickTripFinder />
          </div>
        </div>
      </section>

      {/* STATS BAND (4-Column Hairline Divider) */}
      <section className="bg-cream border-b border-hairline">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 border-x border-hairline">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`p-5 sm:p-7 ${
                  idx % 2 === 1 ? "border-l border-hairline" : ""
                } ${idx >= 2 ? "border-t lg:border-t-0 lg:border-l border-hairline" : ""}`}
              >
                <p className="font-editorial text-4xl sm:text-5xl text-ink tabular-nums-editorial leading-[0.9]">
                  {stat.value}
                </p>
                <p className="mt-2.5 text-xs sm:text-sm text-muted font-medium leading-snug max-w-[24ch]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 01 / LAYANAN SECTION */}
      <section className="relative bg-paper border-b border-hairline">
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <HairlineGridBackdrop />

          <div className="relative z-10 py-14 sm:py-20 lg:py-24">
            <SectionHead
              number="01"
              label="Layanan"
              title="Semua kebutuhan jalan diurus dalam satu pintu."
              description="Dari armada darat, hotel nyaman, konsumsi halal, hingga tour leader berpengalaman — Anda tinggal menikmati perjalanan."
              actionLabel="Lihat semua paket"
              actionHref="/paket"
            />

            {/* Mobile: Swipe Row | Desktop: 4 Cream Info Cards snapped to grid */}
            <div className="pt-8 lg:pt-0">
              <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-0 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
                {SERVICES.map((service, idx) => (
                  <div
                    key={service.id}
                    className="w-[76vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-start md:p-4 lg:p-5 md:border-b md:border-hairline"
                  >
                    <article className="h-full min-h-[240px] rounded-[22px] bg-cream p-6 flex flex-col justify-between border border-hairline">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                          {service.subtitle}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta tabular-nums-editorial">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <div className="mt-10">
                        <h3 className="font-editorial text-2xl sm:text-[26px] text-ink leading-[1.05]">
                          {service.title}
                        </h3>
                        <p className="mt-2.5 text-[15px] text-muted leading-relaxed">
                          {service.description}
                        </p>
                      </div>
                    </article>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 / DESTINATIONS */}
      <HomeDestinationsSection />

      {/* 03 / PAKET TOUR DATA TAB-BOARD */}
      <PackageExplorer />

      {/* MARQUEE BAND (Hairlines + Gloock + Terracotta Four-Point Stars) */}
      <div
        aria-hidden="true"
        className="border-b border-hairline bg-cream py-6 sm:py-8 overflow-hidden select-none"
      >
        <div className="animate-marquee items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {MARQUEE_WORDS.map((word) => (
                <span key={`${dup}-${word}`} className="inline-flex items-center">
                  <span className="font-editorial text-4xl sm:text-6xl lg:text-7xl text-ink tracking-[-0.02em] whitespace-nowrap">
                    {word}
                  </span>
                  <StarOrnament
                    size={16}
                    variant="light"
                    className="mx-6 sm:mx-10"
                  />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 04 / DOKUMENTASI NYATA */}
      <GalleryGrid />

      {/* NIGHT SECTION: 3 LANGKAH PEMESANAN */}
      <section className="relative bg-night text-cream border-b border-hairline-dark">
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <HairlineGridBackdrop dark />

          <div className="relative z-10 py-14 sm:py-20 lg:py-24">
            <SectionHead
              number="05"
              label="Cara Pesan"
              title="Tiga langkah berangkat tanpa ribet."
              description="Alur pemesanan transparan, fleksibel, dan didampingi langsung oleh tim konsultan perjalanan kami."
              actionLabel="Rencanakan trip sekarang"
              actionHref="/daftar"
              dark
            />

            <div className="grid grid-cols-1 md:grid-cols-3 border-b border-hairline-dark">
              {BOOKING_STEPS.map((step, idx) => (
                <div
                  key={step.number}
                  className={`py-8 sm:py-10 md:px-6 ${
                    idx > 0 ? "border-t md:border-t-0 md:border-l border-hairline-dark" : ""
                  }`}
                >
                  <p className="font-editorial text-5xl sm:text-6xl text-terracotta-lit leading-[0.9] tabular-nums-editorial">
                    {step.number}
                  </p>
                  <h3 className="mt-6 font-editorial text-2xl sm:text-3xl text-cream">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] text-night-muted leading-relaxed max-w-[36ch]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & FAQ */}
      <section className="relative bg-paper border-b border-hairline">
        <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <HairlineGridBackdrop />

          <div className="relative z-10 py-14 sm:py-20 lg:py-24 space-y-16 sm:space-y-24">
            {/* Testimonials */}
            <div>
              <SectionHead
                number="06"
                label="Cerita Peserta"
                title="Pengalaman nyata di perjalanan."
                description="Kesan dari koordinator rombongan, peserta open trip, dan keluarga yang sudah berangkat bersama Faaz Wisata."
              />

              <div className="pt-8 lg:pt-0">
                <div className="flex md:grid md:grid-cols-3 gap-3.5 md:gap-0 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
                  {TESTIMONIALS.map((item, idx) => (
                    <div
                      key={item.id}
                      className="w-[82vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-start md:p-5 md:border-b md:border-hairline"
                    >
                      <article className="h-full rounded-[22px] bg-cream border border-hairline p-6 sm:p-7 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-5">
                            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
                              {item.trip}
                            </span>
                            <span className="text-xs font-bold text-ink tabular-nums-editorial">
                              {item.rating}.0 / 5
                            </span>
                          </div>
                          <p className="text-[15px] sm:text-base text-ink leading-relaxed">
                            &ldquo;{item.quote}&rdquo;
                          </p>
                        </div>

                        <div className="mt-6 pt-4 border-t border-hairline">
                          <p className="font-editorial text-lg text-ink">
                            {item.name}
                          </p>
                          <p className="text-xs text-muted mt-0.5">{item.role}</p>
                        </div>
                      </article>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FAQ */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-0 items-start">
              <div className="lg:col-span-1 lg:pr-6">
                <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] mb-4">
                  <StarOrnament size={13} variant="light" />
                  <span className="text-terracotta">07</span>
                  <span className="text-ink">Tanya Jawab</span>
                </div>
                <h2 className="font-editorial text-3xl sm:text-4xl text-ink leading-[1.02]">
                  Pertanyaan yang sering diajukan.
                </h2>
                <p className="mt-3 text-[15px] text-muted leading-relaxed">
                  Belum menemukan jawaban yang Anda cari? Hubungi kami langsung.
                </p>
                <Link
                  href="/kontak"
                  className="group mt-5 inline-flex items-center gap-2 text-[15px] font-semibold text-ink pb-0.5 border-b border-ink/70 hover:border-ink focus-editorial"
                >
                  <span>Hubungi {SITE_CONFIG.name}</span>
                  <ArrowRightLine className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>

              <div className="lg:col-span-3 lg:pl-6">
                <FaqAccordion />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL EDITORIAL CTA */}
      <section className="bg-cream border-b border-hairline">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-end border border-hairline rounded-[22px] bg-paper p-7 sm:p-12">
            <div className="lg:col-span-3">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-terracotta mb-3">
                <StarOrnament size={10} variant="light" />
                <span>Siap Berangkat?</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl text-ink leading-[0.98] tracking-[-0.02em] max-w-[20ch]">
                Susun rencana liburan atau gathering Anda hari ini.
              </h2>
              <p className="mt-4 text-base text-muted leading-relaxed max-w-[46ch]">
                Konsultasikan destinasi, jumlah peserta, dan tanggal pilihan
                Anda tanpa komitmen biaya di awal.
              </p>
            </div>

            <div className="lg:col-span-1 flex flex-col items-start lg:items-end gap-4">
              <Link
                href="/daftar"
                className="inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] transition-all duration-200 hover:-translate-y-px focus-editorial"
              >
                <span>Rencanakan Trip</span>
                <ArrowRightLine className="w-4 h-4" />
              </Link>
              <a
                href={consultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[15px] font-semibold text-ink pb-0.5 border-b border-ink/70 hover:border-ink focus-editorial"
              >
                <span>WhatsApp Admin</span>
                <ArrowUpRightLine className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
