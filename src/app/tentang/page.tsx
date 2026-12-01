import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ShieldCheck,
  HeartHandshake,
  Compass,
  Award,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG, STATS, buildWhatsAppUrl } from "@/data/site";
import GalleryGrid from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Kenali Faaz Tour & Travel (Faaz Wisata) — penyedia perjalanan wisata di Indonesia yang menawarkan layanan transportasi, akomodasi, konsumsi, dan pemandu berpengalaman.",
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Aman & Terorganisir",
    description:
      "Armada terawat, jadwal realistis, serta pendampingan tour leader agar perjalanan berjalan tenang sejak penjemputan hingga pulang.",
  },
  {
    icon: HeartHandshake,
    title: "Pelayanan Hangat & Transparan",
    description:
      "Komunikasi terbuka mengenai rincian fasilitas dan biaya tanpa biaya tersembunyi, serta respons ramah dari tim kami.",
  },
  {
    icon: Compass,
    title: "Itinerary Fleksibel",
    description:
      "Setiap rombongan punya karakter berbeda. Kami siap menyesuaikan destinasi, durasi, hingga tempo perjalanan sesuai kebutuhan Anda.",
  },
  {
    icon: Award,
    title: "Berpengalaman di Ragam Grup",
    description:
      "Dipercaya menangani perjalanan rombongan sekolah, gathering kantor, keluarga besar, hingga open trip lintas daerah di Jawa & Bali.",
  },
];

export default function TentangPage() {
  const waUrl = buildWhatsAppUrl(
    "Halo Faaz Wisata! Saya ingin mengenal lebih lanjut layanan dan paket perjalanan wisata yang tersedia."
  );

  return (
    <div className="pt-28 pb-16 sm:pt-32">
      {/* Intro Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
              <Compass className="w-4 h-4" />
              Tentang {SITE_CONFIG.name}
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-900 leading-tight">
              Teman Perjalanan Terpercaya Menjelajahi Keindahan Indonesia
            </h1>
            <p className="text-base sm:text-lg text-muted leading-relaxed">
              <strong className="text-brand-900">{SITE_CONFIG.legalName}</strong>{" "}
              adalah penyedia layanan tur dan travel di Indonesia yang
              menghadirkan paket wisata lengkap mencakup transportasi,
              akomodasi, konsumsi, serta panduan perjalanan.
            </p>
            <p className="text-base text-muted leading-relaxed">
              Kami berkomitmen menghadirkan pengalaman wisata yang nyaman,
              aman, dan berkesan bagi setiap wisatawan — baik yang bepergian
              secara individu dalam Open Trip, bersama keluarga, maupun
              rombongan besar sekolah dan perusahaan.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <Link
                href="/daftar"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm px-7 py-3.5 shadow-md shadow-brand-900/15 transition-colors"
              >
                <span>Rencanakan Trip Bersama Kami</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-sm px-7 py-3.5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hubungi WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Visual Side */}
          <div className="lg:col-span-6">
            <div className="relative rounded-[2rem] overflow-hidden bg-brand-900 aspect-[4/3] shadow-2xl shadow-brand-900/15">
              <Image
                src="/images/gallery/bali-melasti.webp"
                alt="Dokumentasi perjalanan rombongan Faaz Wisata di Pantai Melasti Bali"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-4 bg-white/95 backdrop-blur-md rounded-2xl p-4 shadow-lg">
                <div className="relative w-12 h-12 rounded-full bg-brand-50 p-1.5 shrink-0">
                  <Image
                    src="/images/logo.png"
                    alt={`Logo ${SITE_CONFIG.name}`}
                    fill
                    sizes="48px"
                    className="object-contain p-1"
                  />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-brand-900">
                    {SITE_CONFIG.legalName}
                  </p>
                  <p className="text-xs text-muted">
                    Kenyamanan &amp; kepuasan peserta adalah prioritas utama kami.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {STATS.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl bg-white border border-brand-900/8 p-6 text-center shadow-[0_8px_30px_rgba(14,77,74,0.04)]"
            >
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-700">
                {stat.value}
              </p>
              <p className="mt-2 text-xs sm:text-sm text-muted font-medium">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Values */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
              Mengapa Memilih Kami
            </span>
            <h2 className="mt-2.5 text-3xl sm:text-4xl font-extrabold text-brand-900">
              Komitmen Layanan Faaz Wisata
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <div
                  key={val.title}
                  className="rounded-3xl bg-white border border-brand-900/8 p-7 shadow-[0_8px_30px_rgba(14,77,74,0.04)]"
                >
                  <div className="w-12 h-12 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center mb-5">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-extrabold text-brand-900">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {val.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <div className="mt-10">
        <GalleryGrid />
      </div>
    </div>
  );
}
