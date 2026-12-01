"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  CheckCircle2,
  Users,
  Clock,
  Sparkles,
  ArrowUpRight,
  MessageCircle,
} from "lucide-react";
import { TOUR_PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";

export default function PackageExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TOUR_PACKAGES[activeIndex];

  const waUrl = buildWhatsAppUrl(
    `Halo Faaz Wisata! Saya tertarik dengan paket *${current.name}*. Boleh minta informasi itinerary dan estimasi biayanya?`
  );

  return (
    <section
      id="paket"
      className="py-20 sm:py-24 bg-gradient-to-b from-brand-50/80 via-white to-surface border-y border-brand-900/6"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
              <Sparkles className="w-4 h-4" />
              8 Kategori Paket Tour
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-900">
              Pilihan Paket untuk Setiap Gaya Perjalanan
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">
              Baik perjalanan solo, liburan keluarga besar, study tour sekolah,
              hingga gathering perusahaan — pilih paket yang paling cocok.
            </p>
          </div>
          <Link
            href="/paket"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-brand-700 hover:text-brand-900 transition-colors self-start md:self-auto"
          >
            <span>Lihat Ringkasan Semua Paket</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Selector Pills (Responsive 2-col mobile -> 4-col tablet -> 8-col/flex desktop) */}
        <div
          role="tablist"
          aria-label="Pilih kategori paket tour"
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 mb-8"
        >
          {TOUR_PACKAGES.map((pkg, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={pkg.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`group flex flex-col items-start text-left rounded-2xl px-3.5 py-3 transition-all duration-200 border cursor-pointer ${
                  isActive
                    ? "bg-brand-700 text-white border-brand-700 shadow-lg shadow-brand-900/15 -translate-y-0.5"
                    : "bg-white text-ink border-brand-900/10 hover:border-brand-600/40 hover:bg-brand-50/50"
                }`}
              >
                <span
                  className={`text-[11px] font-bold tracking-wider ${
                    isActive ? "text-gold-400" : "text-muted"
                  }`}
                >
                  {pkg.number}
                </span>
                <span className="mt-0.5 text-xs sm:text-sm font-bold leading-tight">
                  {pkg.name}
                </span>
              </button>
            );
          })}
        </div>

        {/* Spotlight Panel */}
        <div className="rounded-3xl bg-white border border-brand-900/10 shadow-[0_20px_60px_rgba(14,77,74,0.08)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Image side */}
            <div className="relative lg:col-span-6 min-h-[280px] sm:min-h-[380px] lg:min-h-[470px] bg-brand-900">
              <Image
                key={current.image}
                src={current.image}
                alt={`Paket ${current.name} Faaz Wisata`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-opacity duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-900/80 via-brand-900/15 to-transparent" />

              <div className="absolute top-5 left-5 flex flex-wrap gap-2">
                <span className="inline-flex items-center rounded-full bg-gold-500 text-white px-3.5 py-1 text-xs font-bold shadow-sm">
                  {current.badge}
                </span>
                <span className="inline-flex items-center rounded-full bg-black/50 backdrop-blur-md text-white px-3.5 py-1 text-xs font-semibold">
                  Paket #{current.number}
                </span>
              </div>

              <div className="absolute bottom-5 left-5 right-5 text-white">
                <p className="text-xs font-medium text-brand-100 uppercase tracking-wider">
                  Cocok Untuk
                </p>
                <p className="text-sm sm:text-base font-semibold mt-0.5">
                  {current.audience}
                </p>
              </div>
            </div>

            {/* Content side */}
            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-brand-700 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1">
                    <Users className="w-3.5 h-3.5 text-gold-600" />
                    {current.minParticipants}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1">
                    <Clock className="w-3.5 h-3.5 text-gold-600" />
                    {current.durationRange}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-brand-900 tracking-tight">
                  {current.name}
                </h3>

                <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
                  {current.description}
                </p>

                <div className="mt-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-800 mb-3">
                    Keunggulan Paket Ini
                  </p>
                  <ul className="space-y-2.5">
                    {current.highlights.map((item) => (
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
              </div>

              <div className="mt-8 pt-6 border-t border-brand-900/8 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`/daftar?paket=${current.slug}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm px-6 py-3.5 shadow-md shadow-brand-900/15 transition-all"
                >
                  <span>Rencanakan {current.name}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-semibold text-sm px-6 py-3.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Tanya via WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
