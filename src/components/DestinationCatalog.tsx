"use client";

import { useState, useMemo } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import {
  DESTINATIONS,
  DESTINATION_REGIONS,
  DESTINATION_CATEGORIES,
  type DestinationRegion,
  type DestinationCategory,
} from "@/data/destinations";
import DestinationCard from "./DestinationCard";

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
      <div className="rounded-3xl bg-white border border-brand-900/10 p-5 sm:p-6 shadow-[0_12px_40px_rgba(14,77,74,0.05)] mb-10 space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
          {/* Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-muted absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari destinasi, provinsi, atau spot (mis. Bromo, Borobudur, Klayar)..."
              className="w-full rounded-2xl border border-brand-900/12 bg-surface pl-11 pr-10 py-3 text-sm text-ink placeholder:text-muted/75 focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
            />
            {query && (
              <button
                type="button"
                aria-label="Hapus pencarian"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-muted hover:text-ink cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 text-sm">
            <span className="text-muted">
              Menampilkan{" "}
              <strong className="text-brand-800">{filtered.length}</strong> dari{" "}
              {DESTINATIONS.length} destinasi
            </span>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-gold-600 hover:text-gold-500 underline cursor-pointer"
              >
                Reset Filter
              </button>
            )}
          </div>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-col lg:flex-row gap-4 pt-4 border-t border-brand-900/8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Wilayah:
            </span>
            {DESTINATION_REGIONS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setRegion(item)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  region === item
                    ? "bg-brand-700 text-white"
                    : "bg-surface text-muted hover:bg-brand-50 hover:text-brand-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="hidden lg:block w-px bg-brand-900/10" />

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-muted mr-1">
              Kategori:
            </span>
            {DESTINATION_CATEGORIES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  category === item
                    ? "bg-gold-500 text-white"
                    : "bg-surface text-muted hover:bg-gold-50 hover:text-gold-600"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((dest, idx) => (
            <DestinationCard
              key={dest.slug}
              destination={dest}
              priority={idx < 4}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl bg-white border border-brand-900/10 p-12 text-center">
          <p className="text-lg font-bold text-brand-900">
            Destinasi tidak ditemukan
          </p>
          <p className="mt-2 text-sm text-muted">
            Coba ubah kata kunci pencarian atau reset filter wilayah dan kategori.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-700 text-white text-sm font-semibold px-6 py-2.5 hover:bg-brand-800 cursor-pointer"
          >
            Tampilkan Semua Destinasi
          </button>
        </div>
      )}
    </div>
  );
}
