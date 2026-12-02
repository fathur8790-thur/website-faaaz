"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { ArrowRightLine } from "./EditorialPrimitives";

export default function QuickTripFinder() {
  const router = useRouter();
  const [destSlug, setDestSlug] = useState("");
  const [pkgSlug, setPkgSlug] = useState("");
  const [pax, setPax] = useState("2-5 Orang");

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
            htmlFor="finder-destination"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-1"
          >
            Destinasi Tujuan
          </label>
          <select
            id="finder-destination"
            value={destSlug}
            onChange={(e) => setDestSlug(e.target.value)}
            className="w-full bg-transparent text-[15px] font-medium text-ink focus:outline-none cursor-pointer py-1"
          >
            <option value="">Semua Destinasi Nusantara</option>
            {DESTINATIONS.map((dest) => (
              <option key={dest.slug} value={dest.slug}>
                {dest.name} — {dest.province}
              </option>
            ))}
          </select>
        </div>

        {/* Package */}
        <div className="lg:col-span-3 lg:px-5 lg:border-r lg:border-hairline">
          <label
            htmlFor="finder-package"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-1"
          >
            Jenis Paket
          </label>
          <select
            id="finder-package"
            value={pkgSlug}
            onChange={(e) => setPkgSlug(e.target.value)}
            className="w-full bg-transparent text-[15px] font-medium text-ink focus:outline-none cursor-pointer py-1"
          >
            <option value="">Pilih Paket Tour</option>
            {TOUR_PACKAGES.map((pkg) => (
              <option key={pkg.slug} value={pkg.slug}>
                {pkg.name}
              </option>
            ))}
          </select>
        </div>

        {/* Participants */}
        <div className="lg:col-span-3 lg:px-5">
          <label
            htmlFor="finder-pax"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-1"
          >
            Estimasi Peserta
          </label>
          <select
            id="finder-pax"
            value={pax}
            onChange={(e) => setPax(e.target.value)}
            className="w-full bg-transparent text-[15px] font-medium text-ink focus:outline-none cursor-pointer py-1"
          >
            <option value="1 Orang (Solo)">1 Orang (Solo)</option>
            <option value="2-5 Orang">2 – 5 Orang</option>
            <option value="6-15 Orang">6 – 15 Orang</option>
            <option value="16-40 Orang (Medium Bus)">16 – 40 Orang</option>
            <option value="40+ Orang (Big Bus / Rombongan)">
              40+ Orang (Rombongan)
            </option>
          </select>
        </div>

        {/* Submit */}
        <div className="sm:col-span-2 lg:col-span-2 lg:pl-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2.5 h-12 lg:h-[52px] rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] px-5 transition-all duration-200 hover:-translate-y-px cursor-pointer focus-editorial"
          >
            <span>Rencanakan</span>
            <ArrowRightLine className="w-4 h-4" />
          </button>
        </div>
      </div>
    </form>
  );
}
