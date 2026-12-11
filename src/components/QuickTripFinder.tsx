"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { PARTICIPANT_OPTIONS } from "@/data/site";
import { ArrowRightLine } from "./EditorialPrimitives";
import EditorialSelect, { type SelectOption } from "./EditorialSelect";

export default function QuickTripFinder() {
  const router = useRouter();
  const [destSlug, setDestSlug] = useState("");
  const [pkgSlug, setPkgSlug] = useState("");
  const [pax, setPax] = useState("2–5 Orang");

  const destinationOptions = useMemo<SelectOption[]>(
    () => [
      {
        value: "",
        label: "Semua Destinasi Nusantara",
        description: "Eksplorasi 12 pilihan kota & alam",
      },
      ...DESTINATIONS.map((dest) => ({
        value: dest.slug,
        label: dest.name,
        description:
          dest.province === dest.name ? "Pulau Dewata" : dest.province,
      })),
    ],
    []
  );

  const packageOptions = useMemo<SelectOption[]>(
    () => [
      {
        value: "",
        label: "Pilih Paket Tour",
        description: "Semua kategori perjalanan",
      },
      ...TOUR_PACKAGES.map((pkg) => ({
        value: pkg.slug,
        label: pkg.name,
        description: pkg.badge,
      })),
    ],
    []
  );

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destSlug) params.set("destinasi", destSlug);
    if (pkgSlug) params.set("paket", pkgSlug);
    if (pax) params.set("peserta", pax);
    router.push(`/daftar?${params.toString()}`);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-cream rounded-[22px] lg:rounded-full p-3 sm:p-4 lg:p-2 lg:pl-6 border border-hairline shadow-[0_22px_60px_rgba(15,28,26,0.22)]"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 lg:gap-0 items-center">
        {/* Destination */}
        <div className="lg:col-span-4 lg:pr-4 lg:border-r lg:border-hairline">
          <label
            id="finder-destination-label"
            htmlFor="finder-destination"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-1 cursor-pointer"
          >
            Destinasi Tujuan
          </label>
          <EditorialSelect
            id="finder-destination"
            ariaLabelledBy="finder-destination-label"
            variant="inline"
            value={destSlug}
            onChange={setDestSlug}
            options={destinationOptions}
            placeholder="Semua Destinasi Nusantara"
            minPopoverWidth={290}
          />
        </div>

        {/* Package */}
        <div className="lg:col-span-3 lg:px-5 lg:border-r lg:border-hairline">
          <label
            id="finder-package-label"
            htmlFor="finder-package"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-1 cursor-pointer"
          >
            Jenis Paket
          </label>
          <EditorialSelect
            id="finder-package"
            ariaLabelledBy="finder-package-label"
            variant="inline"
            value={pkgSlug}
            onChange={setPkgSlug}
            options={packageOptions}
            placeholder="Pilih Paket Tour"
            minPopoverWidth={250}
          />
        </div>

        {/* Participants */}
        <div className="lg:col-span-3 lg:px-5">
          <label
            id="finder-pax-label"
            htmlFor="finder-pax"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-1 cursor-pointer"
          >
            Estimasi Peserta
          </label>
          <EditorialSelect
            id="finder-pax"
            ariaLabelledBy="finder-pax-label"
            variant="inline"
            value={pax}
            onChange={setPax}
            options={PARTICIPANT_OPTIONS}
            placeholder="Pilih estimasi peserta"
            minPopoverWidth={270}
          />
        </div>

        {/* Submit */}
        <div className="sm:col-span-2 lg:col-span-2 lg:pl-2">
          <button
            type="submit"
            className="btn-press w-full inline-flex items-center justify-center gap-2.5 h-12 lg:h-[52px] rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] px-5 transition-all duration-200 hover:-translate-y-px cursor-pointer focus-editorial"
          >
            <span>Rencanakan</span>
            <ArrowRightLine className="w-4 h-4" />
          </button>
        </div>
      </div>
    </form>
  );
}
