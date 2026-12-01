"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MapPin, Briefcase, Users, Search } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";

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
      className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-5 shadow-[0_24px_60px_rgba(8,43,42,0.16)] border border-brand-900/10"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-end">
        {/* Destination */}
        <div className="md:col-span-4">
          <label
            htmlFor="finder-destination"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700 mb-1.5"
          >
            <MapPin className="w-3.5 h-3.5 text-gold-500" />
            Destinasi Tujuan
          </label>
          <select
            id="finder-destination"
            value={destSlug}
            onChange={(e) => setDestSlug(e.target.value)}
            className="w-full rounded-xl border border-brand-900/12 bg-surface px-3.5 py-3 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-600 transition-colors"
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
        <div className="md:col-span-3">
          <label
            htmlFor="finder-package"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700 mb-1.5"
          >
            <Briefcase className="w-3.5 h-3.5 text-gold-500" />
            Jenis Paket
          </label>
          <select
            id="finder-package"
            value={pkgSlug}
            onChange={(e) => setPkgSlug(e.target.value)}
            className="w-full rounded-xl border border-brand-900/12 bg-surface px-3.5 py-3 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-600 transition-colors"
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
        <div className="md:col-span-3">
          <label
            htmlFor="finder-pax"
            className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-700 mb-1.5"
          >
            <Users className="w-3.5 h-3.5 text-gold-500" />
            Estimasi Peserta
          </label>
          <select
            id="finder-pax"
            value={pax}
            onChange={(e) => setPax(e.target.value)}
            className="w-full rounded-xl border border-brand-900/12 bg-surface px-3.5 py-3 text-sm font-medium text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/40 focus:border-brand-600 transition-colors"
          >
            <option value="1 Orang (Solo)">1 Orang (Solo)</option>
            <option value="2-5 Orang">2 – 5 Orang</option>
            <option value="6-15 Orang">6 – 15 Orang</option>
            <option value="16-40 Orang (Medium Bus)">16 – 40 Orang</option>
            <option value="40+ Orang (Big Bus / Rombongan)">40+ Orang (Rombongan)</option>
          </select>
        </div>

        {/* Submit */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-brand-700 hover:bg-brand-800 text-white font-semibold text-sm px-5 py-3.5 shadow-md shadow-brand-900/15 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <Search className="w-4 h-4" />
            <span>Rencanakan</span>
          </button>
        </div>
      </div>
    </form>
  );
}
