import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG, STATS, buildWhatsAppUrl } from "@/data/site";
import GalleryGrid from "@/components/GalleryGrid";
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

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali Faaz Tour & Travel (Faaz Wisata), penyedia perjalanan wisata di Indonesia yang menawarkan layanan transportasi, akomodasi, konsumsi, dan pemandu berpengalaman.",
};

const VALUES = [
  {
    number: "01",
    tag: "Keamanan",
    title: "Aman & Terorganisir",
    description:
      "Armada terawat, jadwal realistis, serta pendampingan tour leader agar perjalanan berjalan tenang sejak penjemputan hingga pulang.",
  },
  {
    number: "02",
    tag: "Komunikasi",
    title: "Hangat & Transparan",
    description:
      "Rincian fasilitas dan biaya disampaikan terbuka tanpa biaya tersembunyi, dengan respon cepat dan ramah dari tim kami.",
  },
  {
    number: "03",
    tag: "Fleksibilitas",
    title: "Itinerary Fleksibel",
    description:
      "Setiap rombongan punya karakter berbeda. Kami siap menyesuaikan destinasi, durasi, hingga tempo perjalanan sesuai kebutuhan Anda.",
  },
  {
    number: "04",
    tag: "Pengalaman",
    title: "Beragam Format Grup",
    description:
      "Berpengalaman menangani perjalanan sekolah, gathering perusahaan, keluarga besar, hingga open trip lintas daerah di Jawa & Bali.",
  },
];

export default function TentangPage() {
  const waUrl = buildWhatsAppUrl(
    "Halo Faaz Wisata! Saya ingin mengenal lebih lanjut layanan dan paket perjalanan wisata yang tersedia."
  );

  return (
    <div>
      <section className="pt-28 pb-10 sm:pt-32 sm:pb-16">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <SectionHead
            as="h1"
            number="01"
            label="Tentang Kami"
            title="Teman perjalanan terpercaya menjelajahi Indonesia."
            description="Kenyamanan peserta, ketepatan jadwal, dan kehangatan pelayanan menjadi fondasi setiap perjalanan Faaz Wisata."
          />

          {/* Story + Photo */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-[24px] bg-cream/82 backdrop-blur-sm border border-hairline p-6 sm:p-8 space-y-4">
                <p className="text-base sm:text-lg text-ink leading-relaxed prose-editorial">
                  <strong className="font-semibold">
                    {SITE_CONFIG.legalName}
                  </strong>{" "}
                  adalah penyedia tur dan travel di Indonesia yang menghadirkan
                  paket wisata lengkap mencakup transportasi, akomodasi,
                  konsumsi, serta panduan perjalanan.
                </p>
                <p className="text-base text-muted leading-relaxed prose-editorial">
                  Kami berkomitmen menghadirkan pengalaman perjalanan yang
                  nyaman, terencana, dan berkesan, baik untuk peserta Open Trip
                  individu, liburan keluarga besar, study tour sekolah, maupun
                  gathering perusahaan.
                </p>

                <div className="pt-4 flex flex-wrap items-center gap-5">
                  <Link
                    href="/daftar"
                    className="btn-press inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] transition-colors focus-editorial"
                  >
                    <span>Rencanakan Trip</span>
                    <ArrowRightLine className="w-4 h-4" />
                  </Link>
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[15px] font-semibold text-ink pb-0.5 border-b border-ink/70 hover:border-ink focus-editorial"
                  >
                    <span>Hubungi WhatsApp</span>
                    <ArrowUpRightLine className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-[16px] overflow-hidden bg-night-card aspect-[4/3] shadow-[0_18px_50px_rgba(15,41,39,0.14)]">
                <Image
                  src="/images/gallery/bali-melasti.webp"
                  alt="Dokumentasi perjalanan rombongan Faaz Wisata di Pantai Melasti Bali"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#140c06]/80 via-transparent to-transparent"
                />
                <div className="absolute bottom-4 left-4 right-4 rounded-[20px] bg-cream/95 backdrop-blur-md p-4 border border-hairline flex items-center gap-3.5 shadow-[0_22px_60px_rgba(15,28,26,0.22)]">
                  <div className="relative w-11 h-11 rounded-full bg-paper p-1 shrink-0 border border-hairline">
                    <Image
                      src="/images/logo.png"
                      alt={`Logo ${SITE_CONFIG.name}`}
                      fill
                      sizes="44px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <p className="font-editorial text-lg text-ink leading-tight">
                      {SITE_CONFIG.legalName}
                    </p>
                    <p className="text-xs text-muted mt-0.5">
                      Layanan Wisata {SITE_CONFIG.baseLocation}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[20px] bg-cream/80 backdrop-blur-sm border border-hairline p-5 sm:p-6"
              >
                <p className="font-editorial text-4xl sm:text-5xl text-ink tabular-nums-editorial">
                  <AnimatedCounter value={stat.value} />
                </p>
                <p className="mt-2 text-xs sm:text-sm text-muted font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Values */}
          <div className="mt-16 sm:mt-20">
            <div className="inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.14em] mb-3">
              <StarOrnament size={13} variant="light" />
              <span className="text-terracotta">02</span>
              <span className="text-ink">Komitmen Kami</span>
            </div>
            <h2 className="font-editorial text-2xl sm:text-4xl text-ink leading-[1.1] mb-6 max-w-[24ch]">
              Prinsip kerja di setiap keberangkatan.
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {VALUES.map((val) => (
                <SpotlightCard
                  key={val.title}
                  tone="light"
                  as="article"
                  className="rounded-[22px] bg-cream/82 backdrop-blur-sm border border-hairline hover:border-terracotta/30 transition-colors p-6 min-h-[225px]"
                >
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.12em]">
                    <span className="text-muted">{val.tag}</span>
                    <span className="text-terracotta tabular-nums-editorial">
                      {val.number}
                    </span>
                  </div>
                  <div className="mt-auto pt-8">
                    <h3 className="font-editorial text-2xl text-ink leading-[1.15]">
                      {val.title}
                    </h3>
                    <p className="mt-2.5 text-base text-muted leading-relaxed text-pretty-editorial">
                      {val.description}
                    </p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <GalleryGrid />
    </div>
  );
}
