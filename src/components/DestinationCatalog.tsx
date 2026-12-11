"use client";

import { useState, useMemo } from "react";
import { Search, X } from "lucide-react";
import {
  DESTINATIONS,
  DESTINATION_REGIONS,
  DESTINATION_CATEGORIES,
  type DestinationRegion,
  type DestinationCategory,
} from "@/data/destinations";
import DestinationCard from "./DestinationCard";
import { SlidingPillTabs } from "./MicroInteractions";

export default function DestinationCatalog() {
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState<"Semua" | DestinationRegion>("Semua");
  const [category, setCategory] = useState<"Semua" | DestinationCategory>("Semua");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter((dest) => {
      const matchesRegion = region === "Semua" || dest.region === region;
      const matchesCategory = category === "Semua" || dest.category === category;
      const matchesQuery =
        !q ||
        dest.name.toLowerCase().includes(q) ||
        dest.province.toLowerCase().includes(q) ||
        dest.tagline.toLowerCase().includes(q) ||
        dest.highlights.some((h) => h.toLowerCase().includes(q));
      return matchesRegion && matchesCategory && matchesQuery;
    });
  }, [query, region, category]);

  const hasActiveFilter = query !== "" || region !== "Semua" || category !== "Semua";

  function resetFilters() {
    setQuery("");
    setRegion("Semua");
    setCategory("Semua");
  }

  return (
    <div>
      {/* Search & Filter Panel */}
      <div className="rounded-[24px] bg-cream/85 backdrop-blur-sm border border-hairline p-5 sm:p-6 mb-10 space-y-5 shadow-[0_14px_40px_rgba(15,41,39,0.05)]">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Pill Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari destinasi, provinsi, atau spot (mis. Bromo, Borobudur, Klayar)..."
              className="w-full h-12 rounded-full border border-hairline bg-paper pl-11 pr-11 text-[15px] font-medium text-ink placeholder:text-muted focus:outline-none focus-editorial"
            />
            {query && (
              <button
                type="button"
                aria-label="Hapus pencarian"
                onClick={() => setQuery("")}
                className="btn-press absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 inline-flex items-center justify-center rounded-full text-muted hover:text-ink hover:bg-cream cursor-pointer focus-editorial"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 text-sm">
            <span className="text-muted tabular-nums-editorial">
              Menampilkan{" "}
              <strong className="text-ink font-semibold">{filtered.length}</strong>{" "}
              dari {DESTINATIONS.length} destinasi
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold uppercase tracking-[0.1em] text-terracotta hover:text-ink border-b border-terracotta cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Filter Chips with Sliding Pill Indicators */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-4 pt-4 border-t border-hairline">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted shrink-0">
              Wilayah:
            </span>
            <div className="flex items-center overflow-x-auto no-scrollbar pb-0.5">
              <SlidingPillTabs
                options={DESTINATION_REGIONS}
                value={region}
                onChange={setRegion}
                ariaLabel="Filter katalog berdasarkan wilayah"
                size="sm"
                surface="paper"
              />
            </div>
          </div>

          <div className="hidden lg:block w-px h-7 bg-hairline shrink-0" />

          <div className="flex flex-col sm:flex-row sm:items-center gap-2 min-w-0">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted shrink-0">
              Kategori:
            </span>
            <div className="flex items-center overflow-x-auto no-scrollbar pb-0.5">
              <SlidingPillTabs
                options={DESTINATION_CATEGORIES}
                value={category}
                onChange={setCategory}
                ariaLabel="Filter katalog berdasarkan kategori"
                size="sm"
                surface="paper"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((dest, idx) => (
            <DestinationCard
              key={dest.slug}
              destination={dest}
              index={idx}
              priority={idx < 4}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-[22px] bg-cream border border-hairline p-12 text-center">
          <p className="font-editorial text-2xl text-ink">
            Destinasi tidak ditemukan.
          </p>
          <p className="mt-2 text-sm text-muted">
            Coba ubah kata kunci pencarian atau reset filter wilayah dan kategori.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-press mt-6 inline-flex items-center gap-2 h-11 rounded-full bg-ink text-cream text-sm font-semibold px-6 hover:bg-ink-strong cursor-pointer focus-editorial"
          >
            Tampilkan Semua Destinasi
          </button>
        </div>
      )}
    </div>
  );
}
