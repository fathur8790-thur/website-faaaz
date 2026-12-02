"use client";

import { useState } from "react";
import {
  DESTINATIONS,
  DESTINATION_REGIONS,
  type DestinationRegion,
} from "@/data/destinations";
import DestinationCard from "./DestinationCard";
import { SectionHead } from "./EditorialPrimitives";

export default function HomeDestinationsSection() {
  const [selectedRegion, setSelectedRegion] = useState<"Semua" | DestinationRegion>(
    "Semua"
  );

  const filtered =
    selectedRegion === "Semua"
      ? DESTINATIONS.slice(0, 8)
      : DESTINATIONS.filter((d) => d.region === selectedRegion);

  return (
    <section id="destinasi" className="surface-gradient-sand">
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <SectionHead
          number="02"
          label="Destinasi"
          title="Dua belas destinasi pilihan dari Jawa hingga Bali."
          description="Dari matahari terbit Gunung Bromo, candi bersejarah Jawa Tengah, hingga ketenangan pantai Bali."
          actionLabel="Lihat semua 12 destinasi"
          actionHref="/destinasi"
        />

        {/* Filter Pills Row */}
        <div className="mb-8 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
          {DESTINATION_REGIONS.map((region) => {
            const active = selectedRegion === region;
            return (
              <button
                key={region}
                type="button"
                onClick={() => setSelectedRegion(region)}
                className={`shrink-0 h-10 px-4 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-editorial ${
                  active
                    ? "bg-ink text-cream shadow-sm"
                    : "bg-cream/75 backdrop-blur-sm text-ink border border-hairline hover:bg-cream"
                }`}
              >
                {region}
              </button>
            );
          })}
        </div>

        {/* Mobile: Horizontal Swipe Row | Desktop/Tablet: Clean Open Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
          {filtered.map((dest, idx) => (
            <div
              key={dest.slug}
              className="w-[78vw] max-w-[310px] md:w-auto md:max-w-none shrink-0 snap-start"
            >
              <DestinationCard destination={dest} index={idx} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
