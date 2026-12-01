"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Camera, MapPin, X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";

export default function GalleryGrid() {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  useEffect(() => {
    if (selectedIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIdx(null);
      if (e.key === "ArrowRight")
        setSelectedIdx((i) =>
          i === null ? null : (i + 1) % GALLERY_ITEMS.length
        );
      if (e.key === "ArrowLeft")
        setSelectedIdx((i) =>
          i === null
            ? null
            : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIdx]);

  const activeItem = selectedIdx !== null ? GALLERY_ITEMS[selectedIdx] : null;

  return (
    <section className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-2xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
            <Camera className="w-4 h-4" />
            Dokumentasi Nyata
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-900">
            Momen Kebersamaan Bersama Rombongan Kami
          </h2>
          <p className="mt-3 text-base text-muted leading-relaxed">
            Potret asli keseruan peserta Faaz Wisata di berbagai destinasi
            Nusantara — mulai dari Bali, Dieng, hingga wisata pantai keluarga.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-5">
          {GALLERY_ITEMS.map((item, idx) => {
            const colSpan =
              idx === 0
                ? "md:col-span-7 md:row-span-2 min-h-[280px] md:min-h-[460px]"
                : idx === 1
                ? "md:col-span-5 min-h-[220px]"
                : idx === 2
                ? "md:col-span-5 min-h-[220px]"
                : "md:col-span-6 min-h-[240px]";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIdx(idx)}
                className={`group relative overflow-hidden rounded-3xl bg-brand-900 text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-brand-500 ${colSpan}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />

                <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/15 backdrop-blur-md text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Expand className="w-4 h-4" />
                </div>

                <div className="absolute bottom-0 inset-x-0 p-5 text-white">
                  <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-gold-400 mb-1">
                    {item.packageType}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-white/80">
                    <MapPin className="w-3.5 h-3.5 text-gold-400" />
                    {item.location}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIdx(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full aspect-[16/10] max-h-[75vh] rounded-2xl overflow-hidden bg-black">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="w-full mt-4 flex items-center justify-between gap-4 text-white">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-gold-400">
                  {activeItem.packageType} &bull; {activeItem.location}
                </p>
                <p className="text-base sm:text-lg font-bold mt-0.5">
                  {activeItem.title}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label="Foto sebelumnya"
                  onClick={() =>
                    setSelectedIdx(
                      (selectedIdx - 1 + GALLERY_ITEMS.length) %
                        GALLERY_ITEMS.length
                    )
                  }
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % GALLERY_ITEMS.length)
                  }
                  className="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
