"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  CheckLine,
  StarOrnament,
} from "./EditorialPrimitives";

export default function BookingPlannerForm() {
  const searchParams = useSearchParams();
  const initialDestSlug = searchParams.get("destinasi") ?? "";
  const initialPkgSlug = searchParams.get("paket") ?? "";
  const initialPax = searchParams.get("peserta") ?? "2-5 Orang";

  const matchedDest = DESTINATIONS.find((d) => d.slug === initialDestSlug);
  const matchedPkg = TOUR_PACKAGES.find((p) => p.slug === initialPkgSlug);

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedDestinations, setSelectedDestinations] = useState<string[]>(
    matchedDest ? [matchedDest.name] : []
  );
  const [selectedPackage, setSelectedPackage] = useState<string>(
    matchedPkg ? matchedPkg.name : "Private Trip"
  );
  const [participants, setParticipants] = useState(initialPax);
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [notes, setNotes] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [submittedWaUrl, setSubmittedWaUrl] = useState<string | null>(null);

  function toggleDestination(name: string) {
    setSelectedDestinations((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    const cleanPhone = phone.replace(/[\s\-+]/g, "");
    if (!fullName.trim()) {
      setErrorMsg("Mohon lengkapi nama lengkap Anda.");
      return;
    }
    if (!/^\d{9,15}$/.test(cleanPhone)) {
      setErrorMsg("Nomor WhatsApp/HP harus terdiri dari 9–15 digit angka.");
      return;
    }
    if (selectedDestinations.length === 0) {
      setErrorMsg("Pilih minimal 1 destinasi wisata yang ingin dituju.");
      return;
    }
    if (departureDate && returnDate && returnDate < departureDate) {
      setErrorMsg("Tanggal kepulangan tidak boleh lebih awal dari keberangkatan.");
      return;
    }

    const lines = [
      "Halo *Faaz Wisata*, saya ingin merencanakan perjalanan wisata dengan rincian berikut:",
      "",
      `*Nama:* ${fullName.trim()}`,
      `*No. WhatsApp:* ${phone.trim()}`,
      email.trim() ? `*Email:* ${email.trim()}` : null,
      `*Jenis Paket:* ${selectedPackage}`,
      `*Destinasi Pilihan:* ${selectedDestinations.join(", ")}`,
      `*Estimasi Peserta:* ${participants}`,
      departureDate ? `*Rencana Berangkat:* ${departureDate}` : null,
      returnDate ? `*Rencana Pulang:* ${returnDate}` : null,
      notes.trim() ? `*Catatan Tambahan:* ${notes.trim()}` : null,
      "",
      "Mohon info rekomendasi itinerary dan estimasi biayanya. Terima kasih!",
    ].filter(Boolean);

    setSubmittedWaUrl(buildWhatsAppUrl(lines.join("\n")));
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
      {/* Main Form (Cols 1-2/3 -> lg:col-span-2 or 3; let's use 12-col inside 4-col feel: 8/4 -> col-span-2 / col-span-2 or custom 12) */}
      <div className="lg:col-span-2">
        {submittedWaUrl ? (
          <div className="rounded-[22px] bg-cream border border-hairline p-8 sm:p-10 text-center">
            <div className="w-14 h-14 rounded-full bg-ink text-cream flex items-center justify-center mx-auto mb-5">
              <CheckLine className="w-6 h-6" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
              Siap Dikirim
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-ink">
              Rencana trip Anda sudah siap.
            </h2>
            <p className="mt-3 text-[15px] text-muted max-w-md mx-auto leading-relaxed">
              Ringkasan perjalanan telah disusun rapi. Klik tombol di bawah untuk
              mengirim langsung ke WhatsApp resmi tim Faaz Wisata.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={submittedWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-sm px-7 transition-colors focus-editorial"
              >
                <span>Kirim via WhatsApp</span>
                <ArrowUpRightLine className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmittedWaUrl(null);
                  setErrorMsg("");
                }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 rounded-full border border-hairline bg-paper hover:bg-white text-ink font-semibold text-sm px-6 transition-colors cursor-pointer focus-editorial"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Ubah Rencana</span>
              </button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[24px] bg-cream/85 backdrop-blur-sm border border-hairline p-6 sm:p-8 space-y-8 shadow-[0_14px_40px_rgba(15,41,39,0.05)]"
          >
            {errorMsg && (
              <div
                role="status"
                className="rounded-full bg-paper border border-terracotta px-5 py-3 text-sm font-medium text-terracotta"
              >
                {errorMsg}
              </div>
            )}

            {/* 1. Data Pemesan */}
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-4">
                <StarOrnament size={9} variant="light" />
                <span>01 &bull; Data Pemesan</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reg-name"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
                  >
                    Nama Lengkap *
                  </label>
                  <input
                    id="reg-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Contoh: Budi Santoso"
                    className="w-full h-12 rounded-full border border-hairline bg-paper px-4 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-phone"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
                  >
                    Nomor WhatsApp *
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="081234567890"
                    className="w-full h-12 rounded-full border border-hairline bg-paper px-4 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="reg-email"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
                  >
                    Email (Opsional)
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com (untuk pengiriman penawaran)"
                    className="w-full h-12 rounded-full border border-hairline bg-paper px-4 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
                  />
                </div>
              </div>
            </div>

            {/* 2. Jenis Paket */}
            <div className="pt-6 border-t border-hairline">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-4">
                <StarOrnament size={9} variant="light" />
                <span>02 &bull; Format Paket Tour</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {TOUR_PACKAGES.map((pkg) => {
                  const active = selectedPackage === pkg.name;
                  return (
                    <button
                      key={pkg.slug}
                      type="button"
                      onClick={() => setSelectedPackage(pkg.name)}
                      className={`h-11 rounded-full px-3 text-xs sm:text-sm font-semibold border transition-colors cursor-pointer focus-editorial ${
                        active
                          ? "bg-ink text-cream border-ink"
                          : "bg-paper text-ink border-hairline hover:border-ink/40"
                      }`}
                    >
                      {pkg.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Destinasi */}
            <div className="pt-6 border-t border-hairline">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-1.5">
                <StarOrnament size={9} variant="light" />
                <span>03 &bull; Destinasi Tujuan *</span>
              </div>
              <p className="text-xs text-muted mb-4">
                Bisa pilih lebih dari satu destinasi untuk kombinasi rute.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {DESTINATIONS.map((dest) => {
                  const checked = selectedDestinations.includes(dest.name);
                  return (
                    <button
                      key={dest.slug}
                      type="button"
                      onClick={() => toggleDestination(dest.name)}
                      className={`h-11 rounded-full px-3.5 text-left text-xs sm:text-sm font-medium border transition-colors flex items-center justify-between gap-2 cursor-pointer focus-editorial ${
                        checked
                          ? "bg-ink text-cream border-ink"
                          : "bg-paper text-ink border-hairline hover:border-ink/40"
                      }`}
                    >
                      <span className="truncate">{dest.name}</span>
                      {checked && (
                        <CheckLine className="w-3.5 h-3.5 text-terracotta-lit shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Jadwal & Peserta */}
            <div className="pt-6 border-t border-hairline">
              <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-4">
                <StarOrnament size={9} variant="light" />
                <span>04 &bull; Jadwal &amp; Peserta</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="reg-pax"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
                  >
                    Peserta
                  </label>
                  <select
                    id="reg-pax"
                    value={participants}
                    onChange={(e) => setParticipants(e.target.value)}
                    className="w-full h-12 rounded-full border border-hairline bg-paper px-4 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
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
                <div>
                  <label
                    htmlFor="reg-depart"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
                  >
                    Berangkat
                  </label>
                  <input
                    id="reg-depart"
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full h-12 rounded-full border border-hairline bg-paper px-4 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-return"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
                  >
                    Pulang
                  </label>
                  <input
                    id="reg-return"
                    type="date"
                    value={returnDate}
                    min={departureDate || undefined}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full h-12 rounded-full border border-hairline bg-paper px-4 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="reg-notes"
                  className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
                >
                  Catatan Khusus (Opsional)
                </label>
                <textarea
                  id="reg-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Titik jemput dari Surabaya, request hotel bintang 4, atau sesi gala dinner..."
                  className="w-full rounded-[22px] border border-hairline bg-paper px-4 py-3 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2.5 h-12 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] px-8 transition-colors cursor-pointer focus-editorial"
            >
              <span>Siapkan Rencana Trip</span>
              <ArrowRightLine className="w-4 h-4" />
            </button>
          </form>
        )}
      </div>

      {/* Right 2 Columns: Sticky Editorial Booking Panel */}
      <aside className="lg:col-span-2 lg:sticky lg:top-24">
        <div className="surface-gradient-night rounded-[24px] text-cream p-6 sm:p-8 border border-hairline-dark overflow-hidden shadow-[0_18px_48px_rgba(15,28,26,0.14)]">
          <div className="relative z-10">
          <div className="flex items-start justify-between gap-4 pb-5 border-b border-hairline-dark">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit">
                Draft Perjalanan
              </p>
              <h3 className="mt-1 font-editorial text-2xl sm:text-3xl text-cream">
                Ringkasan Rencana Anda
              </h3>
            </div>
            <StarOrnament size={13} variant="dark" className="mt-1" />
          </div>

          <dl className="divide-y divide-hairline-dark text-sm">
            <div className="py-4 flex items-baseline justify-between gap-4">
              <dt className="text-night-muted">Format Paket</dt>
              <dd className="font-editorial text-xl text-cream text-right">
                {selectedPackage}
              </dd>
            </div>

            <div className="py-4 flex items-baseline justify-between gap-4">
              <dt className="text-night-muted shrink-0">Destinasi</dt>
              <dd className="font-editorial text-xl text-cream text-right">
                {selectedDestinations.length > 0
                  ? selectedDestinations.join(", ")
                  : "Belum dipilih"}
              </dd>
            </div>

            <div className="py-4 flex items-baseline justify-between gap-4">
              <dt className="text-night-muted">Estimasi Peserta</dt>
              <dd className="font-editorial text-xl text-cream text-right tabular-nums-editorial">
                {participants}
              </dd>
            </div>

            <div className="py-4 flex items-baseline justify-between gap-4">
              <dt className="text-night-muted">Tanggal</dt>
              <dd className="font-editorial text-xl text-cream text-right tabular-nums-editorial">
                {departureDate
                  ? `${departureDate}${returnDate ? ` – ${returnDate}` : ""}`
                  : "Fleksibel"}
              </dd>
            </div>
          </dl>

          <p className="mt-5 pt-5 border-t border-hairline-dark text-xs text-night-muted leading-relaxed">
            Konsultasi dan penyusunan penawaran itinerary bersama Faaz Wisata{" "}
            <strong className="text-cream font-semibold">gratis</strong> tanpa
            komitmen pembayaran di awal.
          </p>
          </div>
        </div>
      </aside>
    </div>
  );
}
