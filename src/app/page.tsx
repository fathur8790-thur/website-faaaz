import Link from "next/link";
import Image from "next/image";
import {
  Plane,
  Utensils,
  Bus,
  Building2,
  ArrowRight,
  Star,
  ShieldCheck,
  Quote,
  HelpCircle,
  MessageCircle,
  Compass,
} from "lucide-react";
import {
  SERVICES,
  STATS,
  BOOKING_STEPS,
  TESTIMONIALS,
  SITE_CONFIG,
  buildWhatsAppUrl,
  type ServiceItem,
} from "@/data/site";
import QuickTripFinder from "@/components/QuickTripFinder";
import HomeDestinationsSection from "@/components/HomeDestinationsSection";
import PackageExplorer from "@/components/PackageExplorer";
import GalleryGrid from "@/components/GalleryGrid";
import FaqAccordion from "@/components/FaqAccordion";

function ServiceIcon({ icon }: { icon: ServiceItem["icon"] }) {
  switch (icon) {
    case "plane":
      return <Plane className="w-6 h-6" />;
    case "utensils":
      return <Utensils className="w-6 h-6" />;
    case "bus":
      return <Bus className="w-6 h-6" />;
    case "hotel":
      return <Building2 className="w-6 h-6" />;
  }
}

export default function HomePage() {
  const consultWaUrl = buildWhatsAppUrl(
    "Halo Faaz Wisata! Saya ingin berkonsultasi mengenai rencana perjalanan wisata."
  );

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative min-h-[92vh] flex flex-col justify-end pt-28 pb-10 sm:pb-14 overflow-hidden bg-brand-900">
        {/* Background Photo */}
        <Image
          src="/images/hero/hero-bromo.webp"
          alt="Panorama Matahari Terbit Gunung Bromo Indonesia — Faaz Wisata"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* Editorial Scrim Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-brand-900/65 via-brand-900/40 to-brand-900/90"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-brand-900/80 via-brand-900/35 to-transparent"
        />

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white mb-6">
              <span className="w-2 h-2 rounded-full bg-gold-400" />
              <span>Faaz Tour &amp; Travel &bull; Wisata Nusantara Terpercaya</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Rencanakan Perjalanan{" "}
              <span className="font-serif italic font-semibold text-gold-400">
                Tak Terlupakan
              </span>{" "}
              Menjelajahi Indonesia
            </h1>

            <p className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-2xl">
              Dari matahari terbit Gunung Bromo, pesona budaya Yogyakarta,
              hingga keindahan Bali — kami siapkan transportasi, akomodasi,
              kuliner, dan pemandu berpengalaman untuk liburan tanpa repot.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
              <Link
                href="/destinasi"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-white font-bold text-sm sm:text-base px-7 py-3.5 shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5"
              >
                <Compass className="w-4 h-4" />
                <span>Jelajahi Destinasi</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={consultWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-semibold text-sm sm:text-base px-7 py-3.5 transition-all duration-200"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Konsultasi Gratis via WA</span>
              </a>
            </div>
          </div>

          {/* Quick Trip Finder */}
          <div className="mt-10 sm:mt-14">
            <QuickTripFinder />
          </div>
        </div>
      </section>

      {/* TRUST STATS BAR */}
      <section className="bg-brand-800 text-white border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3"
              >
                <span className="text-3xl sm:text-4xl font-extrabold text-gold-400 tracking-tight">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-brand-100/85 font-medium leading-snug">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="py-20 sm:py-24 bg-white border-b border-brand-900/6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
              <ShieldCheck className="w-4 h-4" />
              Layanan All-In-One
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-900">
              Layanan Terbaik untuk Kenyamanan Perjalanan Anda
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">
              Setiap detail teknis perjalanan kami tangani secara menyeluruh agar
              Anda dapat fokus menikmati momen berharga.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="group rounded-3xl bg-surface p-7 border border-brand-900/8 hover:bg-white hover:border-brand-600/25 hover:shadow-[0_18px_45px_rgba(14,77,74,0.08)] transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-13 h-13 rounded-2xl bg-brand-700 text-white flex items-center justify-center shadow-md shadow-brand-900/15 group-hover:bg-gold-500 transition-colors duration-300">
                  <ServiceIcon icon={service.icon} />
                </div>
                <p className="mt-6 text-xs font-bold uppercase tracking-wider text-gold-600">
                  {service.subtitle}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-brand-900">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm text-muted leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DESTINATIONS SECTION (INTERACTIVE FILTER) */}
      <HomeDestinationsSection />

      {/* 8 PACKAGES INTERACTIVE EXPLORER */}
      <PackageExplorer />

      {/* REAL DOCUMENTATION GALLERY */}
      <GalleryGrid />

      {/* HOW TO BOOK (3 STEPS) */}
      <section className="py-20 sm:py-24 bg-brand-900 text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-96 h-96 rounded-full bg-brand-500/20 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
              Alur Pemesanan Mudah
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">
              3 Langkah Menuju Liburan Tanpa Ribet
            </h2>
            <p className="mt-3 text-base text-brand-100/80 leading-relaxed">
              Proses pemesanan transparan, fleksibel, dan langsung didampingi
              oleh tim konsultan perjalanan Faaz Wisata.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BOOKING_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-3xl bg-white/8 backdrop-blur-sm border border-white/12 p-7 sm:p-8"
              >
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gold-500 text-white font-extrabold text-lg shadow-md">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm text-brand-100/80 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS & FAQ */}
      <section className="py-20 sm:py-24 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Testimonials */}
          <div className="mb-20">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
                <Quote className="w-4 h-4" />
                Cerita Peserta
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-900">
                Pengalaman Nyata Bersama Faaz Wisata
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-3xl bg-white border border-brand-900/8 p-7 shadow-[0_8px_30px_rgba(14,77,74,0.04)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-1 mb-4">
                      {Array.from({ length: item.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="w-4 h-4 fill-gold-400 text-gold-400"
                        />
                      ))}
                    </div>
                    <p className="text-sm sm:text-base text-ink/85 leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 pt-5 border-t border-brand-900/8">
                    <p className="text-sm font-bold text-brand-900">
                      {item.name}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      {item.role} &bull;{" "}
                      <span className="text-brand-700 font-semibold">
                        {item.trip}
                      </span>
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* FAQ */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
                <HelpCircle className="w-4 h-4" />
                Pertanyaan Umum
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-900">
                Masih Ada yang Ingin Ditanyakan?
              </h2>
              <p className="mt-3 text-base text-muted leading-relaxed">
                Temukan jawaban singkat mengenai fleksibilitas itinerary, kuota
                peserta, hingga fasilitas paket wisata kami.
              </p>
              <Link
                href="/kontak"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-brand-700 hover:text-brand-900"
              >
                <span>Hubungi Tim {SITE_CONFIG.name}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA BANNER */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 px-6 sm:px-12 py-12 sm:py-16 text-white shadow-2xl shadow-brand-900/15">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-80 h-80 rounded-full bg-gold-500/20 blur-3xl"
            />
            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  Siap Berangkat?
                </p>
                <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  Wujudkan Rencana Liburan atau Gathering Terbaik Anda Hari Ini
                </h2>
                <p className="mt-3 text-base text-brand-100/85 leading-relaxed">
                  Konsultasikan destinasi, jumlah peserta, dan tanggal pilihan
                  Anda. Tim kami siap membantu menyusun itinerary paling pas
                  sesuai anggaran.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <Link
                  href="/daftar"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-white font-bold text-sm sm:text-base px-7 py-4 shadow-lg transition-all hover:-translate-y-0.5"
                >
                  <span>Rencanakan Trip</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={consultWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-brand-800 hover:bg-brand-50 font-bold text-sm sm:text-base px-7 py-4 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Kami</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
