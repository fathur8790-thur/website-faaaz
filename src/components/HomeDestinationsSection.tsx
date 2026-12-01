"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import {
  DESTINATIONS,
  DESTINATION_REGIONS,
  type DestinationRegion,
} from "@/data/destinations";
import DestinationCard from "./DestinationCard";

export default function HomeDestinationsSection() {
  const [selectedRegion, setSelectedRegion] = useState<"Semua" | DestinationRegion>(
    "Semua"
  );

  const filtered =
    selectedRegion === "Semua"
      ? DESTINATIONS.slice(0, 8)
      : DESTINATIONS.filter((d) => d.region === selectedRegion);

  return (
    <section id="destinasi" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
              <Compass className="w-4 h-4" />
              Destinasi Pilihan Nusantara
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-900">
              Jelajahi Destinasi Favorit Bersama Faaz Wisata
            </h2>
            <p className="mt-3 text-base text-muted leading-relaxed">
              Dari kemegahan candi bersejarah, lautan pasir Bromo, kesejukan
              Dieng, hingga eksotisme pantai Bali &amp; selatan Jawa.
            </p>
          </div>

          {/* Region Chips */}
          <div
            role="tablist"
            aria-label="Filter wilayah destinasi"
            className="flex flex-wrap gap-2"
          >
            {DESTINATION_REGIONS.map((region) => {
              const active = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedRegion(region)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    active
                      ? "bg-brand-700 text-white shadow-sm shadow-brand-900/15"
                      : "bg-white text-muted border border-brand-900/10 hover:border-brand-600/40 hover:text-brand-700"
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((dest) => (
            <DestinationCard key={dest.slug} destination={dest} />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/destinasi"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-white border border-brand-700/20 text-brand-800 font-semibold text-sm hover:bg-brand-700 hover:text-white hover:border-brand-700 shadow-sm transition-all duration-200 group"
          >
            <span>Lihat Semua {DESTINATIONS.length} Destinasi</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
