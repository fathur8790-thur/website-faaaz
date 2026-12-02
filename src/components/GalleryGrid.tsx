"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { HairlineGridBackdrop, SectionHead } from "./EditorialPrimitives";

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
    <section className="relative bg-paper border-b border-hairline">
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <HairlineGridBackdrop />

        <div className="relative z-10 py-14 sm:py-20 lg:py-24">
          <SectionHead
            number="04"
            label="Dokumentasi"
            title="Momen nyata bersama rombongan kami."
            description="Potret asli perjalanan peserta Faaz Wisata di Bali, Dieng, dan destinasi pantai Nusantara."
          />

          {/* Mobile: Horizontal Swipe Row | Desktop: Asymmetric 4-col hairline cells */}
          <div className="pt-8 lg:pt-0">
            <div className="flex lg:grid lg:grid-cols-4 gap-3.5 lg:gap-0 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0">
              {GALLERY_ITEMS.map((item, idx) => {
                const spanClass =
                  idx === 0
                    ? "lg:col-span-2 lg:row-span-2"
                    : "lg:col-span-1";

                return (
                  <div
                    key={item.id}
                    className={`w-[78vw] max-w-[320px] lg:w-auto lg:max-w-none shrink-0 snap-start lg:p-4 lg:border-b lg:border-hairline ${spanClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className="group relative block w-full h-full min-h-[260px] lg:min-h-[240px] overflow-hidden rounded-[6px] bg-night-card text-left cursor-pointer focus-editorial"
                    >
                      <div
                        className={`relative w-full overflow-hidden ${
                          idx === 0
                            ? "aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[510px]"
                            : "aspect-[4/5] lg:aspect-[4/3]"
                        }`}
                      >
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 1024px) 78vw, 35vw"
                          className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-[#140c06]/85 via-[#140c06]/15 to-transparent"
                        />

                        <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-cream/15 backdrop-blur-md border border-cream/35 text-cream flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <Expand className="w-4 h-4" />
                        </span>

                        <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-cream">
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit mb-1">
                            {item.packageType}
                          </p>
                          <h3 className="font-editorial text-lg sm:text-xl leading-snug">
                            {item.title}
                          </h3>
                          <p className="mt-1 text-xs text-cream/80">
                            {item.location}
                          </p>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && selectedIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setSelectedIdx(null)}
          className="fixed inset-0 z-50 bg-night/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setSelectedIdx(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-cream/15 hover:bg-cream/25 text-cream flex items-center justify-center cursor-pointer focus-editorial"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full aspect-[16/10] max-h-[75vh] rounded-[6px] overflow-hidden bg-night-card border border-hairline-dark">
              <Image
                src={activeItem.image}
                alt={activeItem.title}
                fill
                sizes="90vw"
                className="object-contain"
              />
            </div>

            <div className="w-full mt-4 flex items-center justify-between gap-4 text-cream">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit">
                  {activeItem.packageType} &bull; {activeItem.location}
                </p>
                <p className="font-editorial text-xl sm:text-2xl mt-0.5">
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
                  className="w-11 h-11 rounded-full bg-cream/15 hover:bg-cream/25 flex items-center justify-center cursor-pointer focus-editorial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label="Foto berikutnya"
                  onClick={() =>
                    setSelectedIdx((selectedIdx + 1) % GALLERY_ITEMS.length)
                  }
                  className="w-11 h-11 rounded-full bg-cream/15 hover:bg-cream/25 flex items-center justify-center cursor-pointer focus-editorial"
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
