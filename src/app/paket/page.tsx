import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Sparkles,
  CheckCircle2,
  Users,
  Clock,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { TOUR_PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "Paket Tour",
  description:
    "8 kategori paket wisata lengkap dari Faaz Wisata: Open Trip, Private Trip, Corporate Trip, Study Tour, Religi Tour, Family Gathering, Outbond, dan Honeymoon.",
};

export default function PaketPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
            <Sparkles className="w-4 h-4" />
            Paket Tour Lengkap
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-900">
            8 Pilihan Paket Wisata Fleksibel untuk Setiap Kebutuhan
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Seluruh paket wisata Faaz Wisata dapat disesuaikan dari segi rute
            destinasi, durasi, jenis armada, pilihan akomodasi, hingga anggaran
            rombongan Anda.
          </p>
        </div>

        {/* Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {TOUR_PACKAGES.map((pkg) => {
            const waUrl = buildWhatsAppUrl(
              `Halo Faaz Wisata! Saya ingin berkonsultasi mengenai paket *${pkg.name}*. Mohon info rincian fasilitas dan estimasi biayanya.`
            );

            return (
              <article
                key={pkg.slug}
                id={pkg.slug}
                className="group flex flex-col overflow-hidden rounded-3xl bg-white border border-brand-900/10 shadow-[0_12px_40px_rgba(14,77,74,0.05)] hover:shadow-[0_22px_55px_rgba(14,77,74,0.12)] transition-all duration-300"
              >
                {/* Cover */}
                <div className="relative h-60 sm:h-68 w-full overflow-hidden bg-brand-900">
                  <Image
                    src={pkg.image}
                    alt={`Paket ${pkg.name} Faaz Wisata`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-900/85 via-brand-900/20 to-transparent" />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-full bg-gold-500 text-white px-3.5 py-1 text-xs font-bold shadow-sm">
                      {pkg.badge}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-black/50 backdrop-blur-md text-white px-3 py-1 text-xs font-bold">
                      #{pkg.number}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 text-white">
                    <h2 className="text-2xl font-extrabold tracking-tight">
                      {pkg.name}
                    </h2>
                    <p className="text-xs text-brand-100/90 mt-0.5">
                      Ideal untuk: {pkg.audience}
                    </p>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap gap-2.5 text-xs font-semibold text-brand-800 mb-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1">
                        <Users className="w-3.5 h-3.5 text-gold-600" />
                        {pkg.minParticipants}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1">
                        <Clock className="w-3.5 h-3.5 text-gold-600" />
                        {pkg.durationRange}
                      </span>
                    </div>

                    <p className="text-sm text-muted leading-relaxed">
                      {pkg.description}
                    </p>

                    <ul className="mt-5 space-y-2">
                      {pkg.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-ink/90"
                        >
                          <CheckCircle2 className="w-4 h-4 text-brand-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-5 border-t border-brand-900/8 flex flex-col sm:flex-row gap-3">
                    <Link
                      href={`/daftar?paket=${pkg.slug}`}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm px-5 py-3 transition-colors"
                    >
                      <span>Pilih Paket Ini</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-sm px-5 py-3 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Tanya WA</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Custom Trip Banner */}
        <div className="mt-14 rounded-3xl bg-brand-900 text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Butuh Kombinasi Paket atau Itinerary Khusus?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-brand-100/85 leading-relaxed">
              Misalnya gabungan Study Tour + Outbond, atau Corporate Gathering +
              Gala Dinner di Bali. Sampaikan kebutuhan Anda dan kami susunkan
              penawaran khusus.
            </p>
          </div>
          <Link
            href="/daftar"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-gold-500 hover:bg-gold-400 text-white font-bold text-sm px-7 py-3.5 shrink-0 transition-colors"
          >
            <span>Rancang Custom Trip</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
