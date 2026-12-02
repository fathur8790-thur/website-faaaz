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
  HairlineGridBackdrop,
  SectionHead,
  StarOrnament,
} from "./EditorialPrimitives";

const PACKAGE_BAR_LEVELS = [75, 90, 95, 85, 70, 88, 82, 92];

export default function PackageExplorer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const current = TOUR_PACKAGES[activeIndex];

  const waUrl = buildWhatsAppUrl(
    `Halo Faaz Wisata! Saya tertarik dengan paket *${current.name}*. Boleh minta informasi itinerary dan estimasi biayanya?`
  );

  function handleTabKeyDown(e: React.KeyboardEvent, idx: number) {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % TOUR_PACKAGES.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + TOUR_PACKAGES.length) % TOUR_PACKAGES.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = TOUR_PACKAGES.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  }

  return (
    <section id="paket" className="relative bg-cream border-b border-hairline">
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <HairlineGridBackdrop />

        <div className="relative z-10 py-14 sm:py-20 lg:py-24">
          <SectionHead
            number="03"
            label="Paket Tour"
            title="Delapan format perjalanan untuk tiap rombongan."
            description="Pilih salah satu tab paket di bawah untuk melihat rincian kapasitas, durasi, dan fasilitas utamanya."
            actionLabel="Lihat halaman paket"
            actionHref="/paket"
          />

          {/* Data Tab-Board (Wayfarer spec: square cells divided by 1px hairlines) */}
          <div
            role="tablist"
            aria-label="Pilih kategori paket tour"
            className="flex lg:grid lg:grid-cols-8 overflow-x-auto lg:overflow-visible no-scrollbar border-b border-hairline -mx-5 px-5 lg:mx-0 lg:px-0"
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
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`min-w-[120px] lg:min-w-0 shrink-0 flex flex-col justify-between text-left px-4 py-5 border-r border-hairline first:border-l transition-colors duration-200 cursor-pointer focus-editorial ${
                    isActive
                      ? "bg-ink text-cream"
                      : "bg-transparent text-ink hover:bg-paper/70"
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
                    className={`my-4 w-5 h-9 rounded-[3px] overflow-hidden flex items-end ${
                      isActive ? "bg-cream/15" : "bg-ink/[0.06]"
                    }`}
                  >
                    <div
                      style={{ height: `${barPct}%` }}
                      className={`w-full rounded-[3px] transition-colors ${
                        isActive ? "bg-terracotta-lit" : "bg-ink/25"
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

          {/* Detail Panel below Tab-Board */}
          <div
            role="tabpanel"
            aria-label={current.name}
            className="grid grid-cols-1 lg:grid-cols-4 border-b border-hairline bg-paper/60"
          >
            {/* Left 2 cols: Crisp 6px Photo Frame */}
            <div className="lg:col-span-2 p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-hairline">
              <div className="relative aspect-[16/11] lg:aspect-auto lg:h-full min-h-[260px] w-full overflow-hidden rounded-[6px] bg-night-card">
                <Image
                  key={current.image}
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

            {/* Right 2 cols: Editorial Content + Hairline Specs */}
            <div className="lg:col-span-2 p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
                  Cocok Untuk &bull; {current.audience}
                </p>
                <h3 className="mt-2 font-editorial text-3xl sm:text-5xl text-ink leading-[0.98] tracking-[-0.02em]">
                  {current.name}
                </h3>

                {/* 2-col Hairline Fact Strip */}
                <div className="mt-6 grid grid-cols-2 border-y border-hairline">
                  <div className="py-3.5 pr-4">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                      Kapasitas
                    </p>
                    <p className="mt-1 font-editorial text-xl sm:text-2xl text-ink tabular-nums-editorial">
                      {current.minParticipants}
                    </p>
                  </div>
                  <div className="py-3.5 pl-4 border-l border-hairline">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                      Durasi Umum
                    </p>
                    <p className="mt-1 font-editorial text-xl sm:text-2xl text-ink tabular-nums-editorial">
                      {current.durationRange}
                    </p>
                  </div>
                </div>

                <p className="mt-5 text-[15px] sm:text-base text-muted leading-relaxed max-w-[44ch]">
                  {current.description}
                </p>

                {/* Hairline List with Drawn Terracotta Checks */}
                <ul className="mt-6 divide-y divide-hairline border-y border-hairline">
                  {current.highlights.map((item) => (
                    <li
                      key={item}
                      className="py-3 flex items-center gap-3 text-[15px] text-ink"
                    >
                      <CheckLine className="w-4 h-4 text-terracotta shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  href={`/daftar?paket=${current.slug}`}
                  className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] transition-all duration-200 hover:-translate-y-px focus-editorial"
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
      </div>
    </section>
  );
}
