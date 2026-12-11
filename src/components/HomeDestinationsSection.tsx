"use client";

import { useState } from "react";
import {
  DESTINATIONS,
  DESTINATION_REGIONS,
  type DestinationRegion,
} from "@/data/destinations";
import DestinationCard from "./DestinationCard";
import { SectionHead } from "./EditorialPrimitives";
import { SlidingPillTabs } from "./MicroInteractions";

export default function HomeDestinationsSection() {
  const [selectedRegion, setSelectedRegion] = useState<"Semua" | DestinationRegion>(
    "Semua"
  );

  const filtered =
    selectedRegion === "Semua"
      ? DESTINATIONS.slice(0, 8)
      : DESTINATIONS.filter((d) => d.region === selectedRegion);

  return (
    <section id="destinasi" className="relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <SectionHead
          number="02"
          label="Destinasi"
          title="Dua belas destinasi pilihan dari Jawa hingga Bali."
          description="Dari matahari terbit Gunung Bromo, candi bersejarah Jawa Tengah, hingga ketenangan pantai Bali."
          actionLabel="Lihat semua 12 destinasi"
          actionHref="/destinasi"
        />

        {/* Sliding Pill Filter Row */}
        <div className="mb-8 flex items-center overflow-x-auto no-scrollbar pb-1 -mx-5 pl-5 sm:mx-0 sm:pl-0 after:content-[''] after:w-5 after:shrink-0 sm:after:hidden">
          <SlidingPillTabs
            options={DESTINATION_REGIONS}
            value={selectedRegion}
            onChange={setSelectedRegion}
            ariaLabel="Filter destinasi berdasarkan wilayah"
          />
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
