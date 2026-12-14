import Link from "next/link";
import Image from "next/image";
import {
  SERVICES,
  STATS,
  BOOKING_STEPS,
  TESTIMONIALS,
  FAQS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/site";
import JsonLd from "@/components/JsonLd";
import QuickTripFinder from "@/components/QuickTripFinder";
import HomeDestinationsSection from "@/components/HomeDestinationsSection";
import PackageExplorer from "@/components/PackageExplorer";
import GalleryGrid from "@/components/GalleryGrid";
import FaqAccordion from "@/components/FaqAccordion";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  SectionHead,
  StarOrnament,
} from "@/components/EditorialPrimitives";
import {
  AnimatedCounter,
  SpotlightCard,
} from "@/components/MicroInteractions";

const MARQUEE_WORDS = [
  "Open Trip",
  "Private Trip",
  "Corporate Gathering",
  "Study Tour",
  "Religi Tour",
  "Family Gathering",
  "Outbound",
  "Honeymoon",
];

export default function HomePage() {
  const consultWaUrl = buildWhatsAppUrl(
    "Halo Faaz Wisata! Saya ingin berkonsultasi mengenai rencana perjalanan wisata."
  );

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <JsonLd data={faqSchema} />
      {/* HERO SECTION */}
      <section className="relative min-h-[94svh] flex flex-col justify-end pt-28 pb-10 sm:pb-14 overflow-hidden bg-night">
        <Image
          src="/images/hero/hero-bromo.webp"
          alt="Panorama Matahari Terbit Gunung Bromo Indonesia, Faaz Wisata"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Warm editorial scrims */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0f2927]/50 via-[#140c06]/25 to-[#101c1b]/88"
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

            <h1 className="font-editorial text-[clamp(2.6rem,6vw,5.4rem)] leading-[1.06] tracking-[-0.025em] text-cream drop-shadow-[0_14px_40px_rgba(15,28,26,0.45)]">
              Jelajahi Indonesia dengan perjalanan yang tenang.
            </h1>

            <p className="mt-5 text-base sm:text-lg text-cream/90 leading-relaxed max-w-[46ch] text-pretty-editorial drop-shadow-[0_2px_20px_rgba(15,28,26,0.5)]">
              Transportasi, akomodasi, konsumsi, dan pemandu berpengalaman
              disiapkan dalam satu koordinasi yang rapi.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href="/destinasi"
                className="btn-press inline-flex items-center gap-2.5 h-11 px-6 rounded-full bg-cream hover:bg-white text-ink font-semibold text-[15px] shadow-[0_12px_30px_rgba(15,28,26,0.22)] transition-all duration-200 hover:-translate-y-px focus-editorial"
              >
                <span>Eksplor Destinasi</span>
                <ArrowRightLine className="w-4 h-4" />
              </Link>

              <a
                href={consultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press group inline-flex items-center gap-2 h-11 px-4 rounded-full bg-night/45 backdrop-blur-md border border-cream/30 text-cream font-semibold text-[15px] hover:bg-night/65 transition-colors focus-editorial"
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

      {/* STATS BAND (Seamless on continuous grain gradient canvas) */}
      <section className="relative">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-12 pb-6 sm:pt-16 sm:pb-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[20px] bg-cream/72 backdrop-blur-sm border border-hairline px-5 py-5 sm:px-6 sm:py-6"
              >
                <p className="font-editorial text-4xl sm:text-5xl text-ink tabular-nums-editorial leading-[0.9]">
                  <AnimatedCounter value={stat.value} />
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
      <section className="relative">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 sm:py-22">
          <SectionHead
            number="01"
            label="Layanan"
            title="Semua kebutuhan jalan diurus dalam satu pintu."
            description="Dari armada darat, hotel nyaman, konsumsi halal, hingga tour leader berpengalaman, sehingga Anda tinggal menikmati perjalanan."
            actionLabel="Lihat semua paket"
            actionHref="/paket"
          />

          {/* Mobile: Swipe Row | Desktop: 4 Frosted Cream Cards */}
          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
            {SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className="w-[76vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-start"
              >
                <SpotlightCard
                  tone="light"
                  as="article"
                  className="h-full rounded-[22px] bg-cream/80 backdrop-blur-sm p-6 sm:p-7 border border-hairline hover:border-terracotta/30 transition-colors shadow-[0_10px_30px_rgba(15,41,39,0.04)]"
                >
                  <div className="flex items-start justify-between gap-3 min-h-[2.25rem]">
                    <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted leading-snug">
                      {service.subtitle}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-[0.14em] text-terracotta tabular-nums-editorial shrink-0">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <div className="mt-5 pt-5 border-t border-hairline/70 flex-1 flex flex-col">
                    <h3 className="font-editorial text-2xl sm:text-[26px] text-ink leading-[1.15] min-h-[3.5rem] flex items-start">
                      {service.title}
                    </h3>
                    <p className="mt-3 text-base text-muted leading-relaxed text-pretty-editorial">
                      {service.description}
                    </p>
                  </div>
                </SpotlightCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 02 / DESTINATIONS */}
      <HomeDestinationsSection />

      {/* 03 / PAKET TOUR */}
      <PackageExplorer />

      {/* MARQUEE BAND (Seamless transparent over continuous grain canvas) */}
      <div
        aria-hidden="true"
        className="py-6 sm:py-9 overflow-hidden select-none"
      >
        <div className="animate-marquee items-center opacity-90">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {MARQUEE_WORDS.map((word) => (
                <span key={`${dup}-${word}`} className="inline-flex items-center">
                  <span className="font-editorial text-4xl sm:text-6xl lg:text-7xl text-ink/90 tracking-[-0.02em] whitespace-nowrap">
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

      {/* 05 / CARA PESAN: Floating Rounded Dark Editorial Showcase Card */}
      <section className="relative">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
          <div className="surface-gradient-night rounded-[28px] sm:rounded-[34px] text-cream overflow-hidden border border-hairline-dark px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 shadow-[0_24px_70px_rgba(15,28,26,0.16)]">
            <div className="relative z-10">
              <SectionHead
                number="05"
                label="Cara Pesan"
                title="Tiga langkah berangkat tanpa ribet."
                description="Alur pemesanan transparan, fleksibel, dan didampingi langsung oleh tim konsultan perjalanan kami."
                actionLabel="Rencanakan trip sekarang"
                actionHref="/daftar"
                dark
              />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
                {BOOKING_STEPS.map((step) => (
                  <SpotlightCard
                    key={step.number}
                    tone="dark"
                    as="div"
                    className="rounded-[22px] bg-cream/[0.06] backdrop-blur-sm border border-hairline-dark hover:border-terracotta-lit/35 transition-colors p-7 sm:p-8"
                  >
                    <p className="font-editorial text-5xl sm:text-6xl text-terracotta-lit leading-[0.9] tabular-nums-editorial">
                      {step.number}
                    </p>
                    <h3 className="mt-6 font-editorial text-2xl sm:text-3xl text-cream leading-[1.12]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-base text-night-muted leading-relaxed max-w-[36ch] text-pretty-editorial">
                      {step.description}
                    </p>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 06 / TESTIMONIALS & 07 / FAQ */}
      <section className="relative">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24 space-y-20 sm:space-y-24">
          {/* Testimonials */}
          <div>
            <SectionHead
              number="06"
              label="Cerita Peserta"
              title="Pengalaman nyata di perjalanan."
              description="Kesan dari koordinator rombongan, peserta open trip, dan keluarga yang sudah berangkat bersama Faaz Wisata."
            />

            <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
              {TESTIMONIALS.map((item) => (
                <div
                  key={item.id}
                  className="w-[82vw] max-w-[340px] md:w-auto md:max-w-none shrink-0 snap-start"
                >
                  <article className="h-full rounded-[22px] bg-cream/80 backdrop-blur-sm border border-hairline p-6 sm:p-7 flex flex-col justify-between shadow-[0_10px_30px_rgba(15,41,39,0.04)]">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
                          {item.trip}
                        </span>
                        <span className="text-xs font-bold text-ink tabular-nums-editorial">
                          {item.rating}.0 / 5
                        </span>
                      </div>
                      <p className="text-base text-ink leading-relaxed text-pretty-editorial">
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

          {/* FAQ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4">
              <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] mb-4">
                <StarOrnament size={13} variant="light" />
                <span className="text-terracotta">07</span>
                <span className="text-ink">Tanya Jawab</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-ink leading-[1.1]">
                Pertanyaan yang sering diajukan.
              </h2>
              <p className="mt-3 text-base text-muted leading-relaxed text-pretty-editorial">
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

            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL EDITORIAL CTA */}
      <section className="relative">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-20 sm:pb-24 pt-4">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end rounded-[28px] bg-cream/82 backdrop-blur-md border border-hairline p-7 sm:p-12 shadow-[0_18px_50px_rgba(15,41,39,0.06)]">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-terracotta mb-3">
                <StarOrnament size={10} variant="light" />
                <span>Siap Berangkat?</span>
              </div>
              <h2 className="font-editorial text-3xl sm:text-5xl text-ink leading-[1.08] tracking-[-0.02em] max-w-[20ch]">
                Susun rencana liburan atau gathering Anda hari ini.
              </h2>
              <p className="mt-4 text-base text-muted leading-relaxed max-w-[46ch] text-pretty-editorial">
                Konsultasikan destinasi, jumlah peserta, dan tanggal pilihan
                Anda tanpa komitmen biaya di awal.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col items-start lg:items-end gap-4">
              <Link
                href="/daftar"
                className="btn-press inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] transition-all duration-200 hover:-translate-y-px focus-editorial"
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
