"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { TOUR_PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  CheckLine,
  SectionHead,
  StarOrnament,
} from "./EditorialPrimitives";

const PACKAGE_BAR_LEVELS = [75, 90, 95, 85, 70, 88, 82, 92];

export default function PackageExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<-1 | 0 | 1>(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = TOUR_PACKAGES[activeIndex];

  const waUrl = buildWhatsAppUrl(
    `Halo Faaz Wisata! Saya tertarik dengan paket *${current.name}*. Boleh minta informasi itinerary dan estimasi biayanya?`
  );

  function selectPackage(nextIdx: number) {
    if (nextIdx === activeIndex) return;
    setSlideDir(nextIdx > activeIndex ? 1 : -1);
    setActiveIndex(nextIdx);
  }

  function handleTabKeyDown(e: React.KeyboardEvent, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TOUR_PACKAGES.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + TOUR_PACKAGES.length) % TOUR_PACKAGES.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TOUR_PACKAGES.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      selectPackage(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  const slideAnimClass =
    slideDir === 1
      ? "animate-slide-from-right"
      : slideDir === -1
      ? "animate-slide-from-left"
      : "";

  return (
    <section id="paket" className="relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <SectionHead
          number="03"
          label="Paket Tour"
          title="Delapan format perjalanan untuk tiap rombongan."
          description="Pilih salah satu tab paket di bawah untuk melihat rincian kapasitas, durasi, dan fasilitas utamanya."
          actionLabel="Lihat halaman paket"
          actionHref="/paket"
        />

        {/* Soft Rounded Tactile Tab Strip */}
        <div
          role="tablist"
          aria-label="Pilih kategori paket tour"
          className="flex lg:grid lg:grid-cols-8 gap-2.5 overflow-x-auto lg:overflow-visible no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0 mb-6 pb-1"
        >
          {TOUR_PACKAGES.map((pkg, idx) => {
            const isActive = idx === activeIndex;
            const barPct = PACKAGE_BAR_LEVELS[idx] ?? 80;
            const isPopular = idx === 0 || idx === 2 || idx === 3;

            return (
              <button
                key={pkg.slug}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                aria-selected={isActive}
                tabIndex={isActive ? 0 : -1}
                onClick={() => selectPackage(idx)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`btn-press min-w-[128px] lg:min-w-0 shrink-0 flex flex-col justify-between text-left px-4 py-4 rounded-[18px] border transition-all duration-200 cursor-pointer focus-editorial ${
                  isActive
                    ? "bg-ink text-cream border-ink shadow-[0_14px_34px_rgba(15,41,39,0.18)] -translate-y-0.5"
                    : "bg-cream/78 backdrop-blur-sm text-ink border-hairline hover:bg-cream"
                }`}
              >
                <div className="flex items-center justify-between gap-2 w-full">
                  <span
                    className={`text-[11px] font-bold uppercase tracking-[0.14em] tabular-nums-editorial ${
                      isActive ? "text-terracotta-lit" : "text-muted"
                    }`}
                  >
                    {pkg.number}
                  </span>
                  {isPopular && (
                    <StarOrnament
                      size={8}
                      variant={isActive ? "dark" : "light"}
                    />
                  )}
                </div>

                {/* Slim Vertical Bar */}
                <div
                  aria-hidden="true"
                  className={`my-3.5 w-4 h-7 rounded-[3px] overflow-hidden flex items-end ${
                    isActive ? "bg-cream/15" : "bg-ink/[0.08]"
                  }`}
                >
                  <div
                    style={{ height: `${barPct}%` }}
                    className={`w-full rounded-[3px] transition-colors ${
                      isActive ? "bg-terracotta-lit" : "bg-ink/30"
                    }`}
                  />
                </div>

                <div>
                  <p className="font-editorial text-lg leading-tight">
                    {pkg.name}
                  </p>
                  <p
                    className={`mt-1 text-[11px] truncate ${
                      isActive ? "text-night-muted" : "text-muted"
                    }`}
                  >
                    {pkg.minParticipants}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail Spotlight Panel */}
        <div
          role="tabpanel"
          aria-label={current.name}
          className="grid grid-cols-1 lg:grid-cols-12 rounded-[26px] bg-cream/85 backdrop-blur-md border border-hairline overflow-hidden shadow-[0_18px_50px_rgba(15,41,39,0.06)]"
        >
          {/* Left: Photo Frame */}
          <div className="lg:col-span-6 p-4 sm:p-5 overflow-hidden">
            <div
              key={`photo-${current.slug}`}
              className={`relative aspect-[16/11] lg:aspect-auto lg:h-full min-h-[260px] w-full overflow-hidden rounded-[14px] bg-night-card ${slideAnimClass}`}
            >
              <Image
                src={current.image}
                alt={`Paket ${current.name} Faaz Wisata`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#140c06]/70 via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-cream">
                <span className="inline-flex items-center gap-2 rounded-full bg-cream/15 backdrop-blur-md border border-cream/40 px-4 py-1.5 text-xs font-semibold">
                  <StarOrnament size={8} variant="dark" />
                  {current.badge}
                </span>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-cream/85">
                  Paket {current.number}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Details */}
          <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between overflow-hidden">
            <div key={`detail-${current.slug}`} className={slideAnimClass}>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
                Cocok Untuk &bull; {current.audience}
              </p>
              <h3 className="mt-2 font-editorial text-3xl sm:text-5xl text-ink leading-[1.08] tracking-[-0.02em]">
                {current.name}
              </h3>

              {/* Soft Spec Pills */}
              <div className="mt-6 grid grid-cols-1 min-[360px]:grid-cols-2 gap-3">
                <div className="min-w-0 rounded-2xl bg-paper/75 px-4 py-3.5 border border-hairline">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                    Kapasitas
                  </p>
                  <p className="mt-1.5 text-base sm:text-lg font-bold text-ink leading-snug break-words tabular-nums-editorial">
                    {current.minParticipants}
                  </p>
                </div>
                <div className="min-w-0 rounded-2xl bg-paper/75 px-4 py-3.5 border border-hairline">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                    Durasi Umum
                  </p>
                  <p className="mt-1.5 text-base sm:text-lg font-bold text-ink leading-snug break-words tabular-nums-editorial">
                    {current.durationRange}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-base text-muted leading-relaxed max-w-[46ch] text-pretty-editorial">
                {current.description}
              </p>

              {/* Checklist */}
              <ul className="mt-6 space-y-2.5">
                {current.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-base text-ink leading-snug"
                  >
                    <CheckLine className="w-4 h-4 text-terracotta shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Link
                href={`/daftar?paket=${current.slug}`}
                className="btn-press inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] transition-all duration-200 hover:-translate-y-px focus-editorial"
              >
                <span>Pilih {current.name}</span>
                <ArrowRightLine className="w-4 h-4" />
              </Link>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-[15px] font-semibold text-ink pb-0.5 border-b border-ink/70 hover:border-ink focus-editorial"
              >
                <span>Tanya via WhatsApp</span>
                <ArrowUpRightLine className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
