"use client";

import { useState } from "react";
import {
  DESTINATIONS,
  DESTINATION_REGIONS,
  type DestinationRegion,
} from "@/data/destinations";
import DestinationCard from "./DestinationCard";
import { HairlineGridBackdrop, SectionHead } from "./EditorialPrimitives";

export default function HomeDestinationsSection() {
  const [selectedRegion, setSelectedRegion] = useState<"Semua" | DestinationRegion>(
    "Semua"
  );

  const filtered =
    selectedRegion === "Semua"
      ? DESTINATIONS.slice(0, 8)
      : DESTINATIONS.filter((d) => d.region === selectedRegion);

  return (
    <section id="destinasi" className="relative bg-paper border-b border-hairline">
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <HairlineGridBackdrop />

        <div className="relative z-10 py-14 sm:py-20 lg:py-24">
          <SectionHead
            number="02"
            label="Destinasi"
            title="Dua belas destinasi pilihan dari Jawa hingga Bali."
            description="Dari matahari terbit Gunung Bromo, candi bersejarah Jawa Tengah, hingga ketenangan pantai Bali."
            actionLabel="Lihat semua 12 destinasi"
            actionHref="/destinasi"
          />

          {/* Filter Pills Row aligned on grid */}
          <div className="py-6 border-b border-hairline flex items-center gap-2 overflow-x-auto no-scrollbar">
            {DESTINATION_REGIONS.map((region) => {
              const active = selectedRegion === region;
              return (
                <button
                  key={region}
                  type="button"
                  onClick={() => setSelectedRegion(region)}
                  className={`shrink-0 h-10 px-4 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer focus-editorial ${
                    active
                      ? "bg-ink text-cream"
                      : "bg-transparent text-ink border border-hairline hover:border-ink/40"
                  }`}
                >
                  {region}
                </button>
              );
            })}
          </div>

          {/* Mobile: Horizontal Swipe Row | Desktop/Tablet: 4-Column Grid Cells */}
          <div className="pt-8 lg:pt-0">
            <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-0 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
              {filtered.map((dest, idx) => (
                <div
                  key={dest.slug}
                  className="w-[78vw] max-w-[310px] md:w-auto md:max-w-none shrink-0 snap-start md:p-4 lg:p-5 md:border-b md:border-hairline"
                >
                  <DestinationCard destination={dest} index={idx} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
