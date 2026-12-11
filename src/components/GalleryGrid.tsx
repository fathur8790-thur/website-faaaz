"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/gallery";
import { SectionHead } from "./EditorialPrimitives";

export default function GalleryGrid() {
  const pathname = usePathname();
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [slideDir, setSlideDir] = useState<-1 | 0 | 1>(0);
  const [mounted, setMounted] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const lastTriggerIdxRef = useRef<number | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto-close lightbox if user navigates to another route
  useEffect(() => {
    setSelectedIdx(null);
    setSlideDir(0);
  }, [pathname]);

  function openLightbox(idx: number) {
    lastTriggerIdxRef.current = idx;
    setSlideDir(0);
    setSelectedIdx(idx);
  }

  const closeLightbox = useCallback(() => {
    setSelectedIdx(null);
    setSlideDir(0);
    const triggerIdx = lastTriggerIdxRef.current;
    if (triggerIdx !== null) {
      window.requestAnimationFrame(() => {
        triggerRefs.current[triggerIdx]?.focus();
      });
    }
  }, []);

  function stepPhoto(dir: -1 | 1) {
    setSlideDir(dir);
    setSelectedIdx((i) =>
      i === null
        ? null
        : (i + dir + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }

  function jumpToPhoto(dotIdx: number) {
    if (selectedIdx === null || dotIdx === selectedIdx) return;
    setSlideDir(dotIdx > selectedIdx ? 1 : -1);
    setSelectedIdx(dotIdx);
  }

  // Move focus into Lightbox when opened
  useEffect(() => {
    if (selectedIdx !== null) {
      window.requestAnimationFrame(() => {
        closeBtnRef.current?.focus();
      });
    }
  }, [selectedIdx !== null]); // eslint-disable-line react-hooks/exhaustive-deps

  // Lock body scroll, trap focus, & wire keyboard navigation while Lightbox is open
  useEffect(() => {
    if (selectedIdx === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        setSlideDir(1);
        setSelectedIdx((i) =>
          i === null ? null : (i + 1) % GALLERY_ITEMS.length
        );
        return;
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        setSlideDir(-1);
        setSelectedIdx((i) =>
          i === null
            ? null
            : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIdx, closeLightbox]);

  const activeItem = selectedIdx !== null ? GALLERY_ITEMS[selectedIdx] : null;
  const slideAnimClass =
    slideDir === 1
      ? "animate-slide-from-right"
      : slideDir === -1
      ? "animate-slide-from-left"
      : "";

  const lightboxModal =
    mounted && activeItem && selectedIdx !== null
      ? createPortal(
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-[#0b1514]/94 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 lg:p-8"
          >
            {/* Top Bar: Counter & Always-Visible Close Button */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl mx-auto flex items-center justify-between gap-4 text-cream"
            >
              <div className="inline-flex items-center gap-3">
                <span className="rounded-full bg-cream/12 border border-cream/20 px-3.5 py-1.5 text-xs font-bold tracking-[0.14em] tabular-nums-editorial">
                  {String(selectedIdx + 1).padStart(2, "0")} /{" "}
                  {String(GALLERY_ITEMS.length).padStart(2, "0")}
                </span>
                <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.14em] text-terracotta-lit">
                  {activeItem.packageType}
                </span>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Tutup pratinjau foto"
                className="btn-press inline-flex items-center gap-2 h-11 px-4 rounded-full bg-cream/14 hover:bg-cream text-cream hover:text-ink border border-cream/25 text-xs font-semibold transition-colors cursor-pointer focus-editorial"
              >
                <X className="w-4 h-4" />
                <span>Tutup</span>
              </button>
            </div>

            {/* Center Photo Stage (Natural Aspect Ratio, Zero Ugly Letterbox Frame) */}
            <div className="relative flex-1 min-h-0 w-full max-w-6xl mx-auto my-4 flex items-center justify-center overflow-hidden">
              {/* Desktop Prev Button */}
              <button
                type="button"
                aria-label="Foto sebelumnya"
                onClick={(e) => {
                  e.stopPropagation();
                  stepPhoto(-1);
                }}
                className="btn-press hidden md:flex absolute left-0 z-10 w-12 h-12 rounded-full bg-cream/14 hover:bg-cream text-cream hover:text-ink border border-cream/25 items-center justify-center transition-colors cursor-pointer focus-editorial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* Actual Image Container fitted tightly to the photo */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="relative flex items-center justify-center max-h-full max-w-full md:px-16"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={`${activeItem.image}-${selectedIdx}`}
                  src={activeItem.image}
                  alt={activeItem.title}
                  className={`max-h-[68vh] sm:max-h-[72vh] max-w-full w-auto h-auto object-contain rounded-[14px] shadow-[0_24px_70px_rgba(0,0,0,0.55)] ring-1 ring-cream/15 select-none ${slideAnimClass}`}
                />
              </div>

              {/* Desktop Next Button */}
              <button
                type="button"
                aria-label="Foto berikutnya"
                onClick={(e) => {
                  e.stopPropagation();
                  stepPhoto(1);
                }}
                className="btn-press hidden md:flex absolute right-0 z-10 w-12 h-12 rounded-full bg-cream/14 hover:bg-cream text-cream hover:text-ink border border-cream/25 items-center justify-center transition-colors cursor-pointer focus-editorial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Caption & Mobile Controls */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 border-t border-cream/15 pt-4 text-cream"
            >
              <div key={activeItem.id} className={slideAnimClass}>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit">
                  {activeItem.packageType} &bull; {activeItem.location}
                </p>
                <p className="font-editorial text-xl sm:text-2xl mt-1 leading-snug">
                  {activeItem.title}
                </p>
              </div>

              {/* Dot indicators + Mobile Prev/Next */}
              <div className="flex items-center gap-3 self-end sm:self-auto">
                <div className="flex items-center gap-0.5 mr-1">
                  {GALLERY_ITEMS.map((dotItem, dotIdx) => (
                    <button
                      key={dotItem.id}
                      type="button"
                      aria-label={`Lihat foto ${dotIdx + 1}`}
                      aria-current={dotIdx === selectedIdx ? "true" : undefined}
                      onClick={() => jumpToPhoto(dotIdx)}
                      className="p-2 rounded-full inline-flex items-center justify-center cursor-pointer focus-editorial group"
                    >
                      <span
                        className={`block h-2 rounded-full transition-all ${
                          dotIdx === selectedIdx
                            ? "w-6 bg-terracotta-lit"
                            : "w-2 bg-cream/35 group-hover:bg-cream/70"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <div className="flex md:hidden items-center gap-2">
                  <button
                    type="button"
                    aria-label="Foto sebelumnya"
                    onClick={() => stepPhoto(-1)}
                    className="btn-press w-11 h-11 rounded-full bg-cream/15 hover:bg-cream/25 flex items-center justify-center cursor-pointer focus-editorial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Foto berikutnya"
                    onClick={() => stepPhoto(1)}
                    className="btn-press w-11 h-11 rounded-full bg-cream/15 hover:bg-cream/25 flex items-center justify-center cursor-pointer focus-editorial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section className="relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <SectionHead
          number="04"
          label="Dokumentasi"
          title="Momen nyata bersama rombongan kami."
          description="Potret asli perjalanan peserta Faaz Wisata di Bali, Dieng, dan destinasi pantai Nusantara."
        />

        {/* Mobile: Horizontal Swipe Row | Desktop: Edge-to-Edge Bento Grid (Zero Dark Bars) */}
        <div className="flex lg:grid lg:grid-cols-4 lg:grid-rows-2 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 lg:mx-0 lg:px-0">
          {GALLERY_ITEMS.map((item, idx) => {
            const bentoClasses =
              idx === 0
                ? "lg:col-span-2 lg:row-span-2 h-[340px] sm:h-[380px] lg:h-[540px]"
                : "lg:col-span-1 h-[340px] sm:h-[380px] lg:h-[260px]";

            return (
              <div
                key={item.id}
                className={`w-[78vw] max-w-[320px] lg:w-auto lg:max-w-none shrink-0 snap-start ${bentoClasses}`}
              >
                <button
                  ref={(el) => {
                    triggerRefs.current[idx] = el;
                  }}
                  type="button"
                  onClick={() => openLightbox(idx)}
                  className="group relative block w-full h-full overflow-hidden rounded-[14px] bg-night-card text-left cursor-pointer focus-editorial shadow-[0_12px_34px_rgba(15,41,39,0.1)]"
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
                    className="absolute inset-0 bg-gradient-to-t from-[#140c06]/85 via-[#140c06]/18 to-transparent"
                  />

                  <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-cream/18 backdrop-blur-md border border-cream/35 text-cream flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <Expand className="w-4 h-4" />
                  </span>

                  <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 text-cream">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit mb-1">
                      {item.packageType}
                    </p>
                    <h3 className="font-editorial text-lg sm:text-xl leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-cream/80">{item.location}</p>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {lightboxModal}
    </section>
  );
}
