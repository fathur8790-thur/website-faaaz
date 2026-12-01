"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  MessageCircle,
  Calendar,
  MapPin,
  Briefcase,
  Users,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";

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

    const waUrl = buildWhatsAppUrl(lines.join("\n"));
    setSubmittedWaUrl(waUrl);
  }

  function resetForm() {
    setSubmittedWaUrl(null);
    setErrorMsg("");
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Main Form */}
      <div className="lg:col-span-8">
        {submittedWaUrl ? (
          <div className="rounded-3xl bg-white border border-emerald-200 p-8 sm:p-10 shadow-[0_18px_50px_rgba(14,77,74,0.08)] text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-5">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-900">
              Rencana Trip Anda Siap Dikirim!
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted max-w-lg mx-auto leading-relaxed">
              Ringkasan perjalanan Anda sudah kami susun dengan rapi. Klik tombol
              di bawah untuk mengirim langsung ke WhatsApp resmi tim Faaz Wisata
              dan mendapatkan respon cepat.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={submittedWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-8 py-4 shadow-lg shadow-emerald-900/15 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Kirim Rencana via WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={resetForm}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-surface hover:bg-brand-50 text-brand-800 border border-brand-900/10 font-semibold text-sm px-6 py-4 transition-colors cursor-pointer"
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
            className="rounded-3xl bg-white border border-brand-900/10 p-6 sm:p-8 shadow-[0_14px_45px_rgba(14,77,74,0.06)] space-y-7"
          >
            {errorMsg && (
              <div
                role="alert"
                className="rounded-2xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700"
              >
                {errorMsg}
              </div>
            )}

            {/* 1. Data Pemesan */}
            <div>
              <h2 className="text-lg font-extrabold text-brand-900 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-brand-700 text-white text-xs font-bold inline-flex items-center justify-center">
                  1
                </span>
                Data Pemesan
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="reg-name"
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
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
                    className="w-full rounded-xl border border-brand-900/15 bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-phone"
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Nomor WhatsApp *
                  </label>
                  <input
                    id="reg-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    className="w-full rounded-xl border border-brand-900/15 bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label
                    htmlFor="reg-email"
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Email (Opsional)
                  </label>
                  <input
                    id="reg-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com (untuk pengiriman penawaran PDF)"
                    className="w-full rounded-xl border border-brand-900/15 bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
                  />
                </div>
              </div>
            </div>

            {/* 2. Pilih Jenis Paket */}
            <div className="pt-6 border-t border-brand-900/8">
              <h2 className="text-lg font-extrabold text-brand-900 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-brand-700 text-white text-xs font-bold inline-flex items-center justify-center">
                  2
                </span>
                Pilih Jenis Paket Tour *
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {TOUR_PACKAGES.map((pkg) => {
                  const active = selectedPackage === pkg.name;
                  return (
                    <button
                      key={pkg.slug}
                      type="button"
                      onClick={() => setSelectedPackage(pkg.name)}
                      className={`rounded-xl px-3.5 py-3 text-left text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                        active
                          ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                          : "bg-surface text-ink border-brand-900/10 hover:border-brand-600/40"
                      }`}
                    >
                      {pkg.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Pilih Destinasi */}
            <div className="pt-6 border-t border-brand-900/8">
              <h2 className="text-lg font-extrabold text-brand-900 mb-1.5 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-brand-700 text-white text-xs font-bold inline-flex items-center justify-center">
                  3
                </span>
                Pilih Destinasi Tujuan *
              </h2>
              <p className="text-xs text-muted mb-4">
                Anda bisa memilih lebih dari satu destinasi untuk kombinasi rute.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                {DESTINATIONS.map((dest) => {
                  const checked = selectedDestinations.includes(dest.name);
                  return (
                    <button
                      key={dest.slug}
                      type="button"
                      onClick={() => toggleDestination(dest.name)}
                      className={`rounded-xl px-3.5 py-2.5 text-left text-xs sm:text-sm font-semibold border transition-all flex items-center justify-between gap-2 cursor-pointer ${
                        checked
                          ? "bg-gold-50 text-brand-900 border-gold-500 ring-1 ring-gold-500"
                          : "bg-surface text-muted border-brand-900/10 hover:border-brand-600/35 hover:text-ink"
                      }`}
                    >
                      <span className="truncate">{dest.name}</span>
                      {checked && (
                        <CheckCircle2 className="w-4 h-4 text-gold-600 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Jadwal & Peserta */}
            <div className="pt-6 border-t border-brand-900/8">
              <h2 className="text-lg font-extrabold text-brand-900 mb-4 flex items-center gap-2">
                <span className="w-7 h-7 rounded-full bg-brand-700 text-white text-xs font-bold inline-flex items-center justify-center">
                  4
                </span>
                Jadwal &amp; Jumlah Peserta
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="reg-pax"
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Estimasi Peserta
                  </label>
                  <select
                    id="reg-pax"
                    value={participants}
                    onChange={(e) => setParticipants(e.target.value)}
                    className="w-full rounded-xl border border-brand-900/15 bg-surface px-3.5 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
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
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Rencana Berangkat
                  </label>
                  <input
                    id="reg-depart"
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="w-full rounded-xl border border-brand-900/15 bg-surface px-3.5 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="reg-return"
                    className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
                  >
                    Rencana Pulang
                  </label>
                  <input
                    id="reg-return"
                    type="date"
                    value={returnDate}
                    min={departureDate || undefined}
                    onChange={(e) => setReturnDate(e.target.value)}
                    className="w-full rounded-xl border border-brand-900/15 bg-surface px-3.5 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="reg-notes"
                  className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
                >
                  Catatan / Permintaan Khusus (Opsional)
                </label>
                <textarea
                  id="reg-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Contoh: Titik jemput dari Surabaya, request hotel bintang 4, atau butuh sesi gala dinner..."
                  className="w-full rounded-xl border border-brand-900/15 bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm sm:text-base px-8 py-4 shadow-lg shadow-brand-900/15 transition-all cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-gold-400" />
              <span>Siapkan Rencana Trip &amp; Konsultasi</span>
            </button>
          </form>
        )}
      </div>

      {/* Live Summary Sidebar */}
      <aside className="lg:col-span-4 lg:sticky lg:top-28">
        <div className="rounded-3xl bg-brand-900 text-white p-6 sm:p-7 shadow-xl shadow-brand-900/15">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
            Ringkasan Rencana Anda
          </p>
          <h3 className="mt-1.5 text-xl font-extrabold">
            Draft Perjalanan Faaz Wisata
          </h3>

          <dl className="mt-6 space-y-4 text-sm border-t border-white/10 pt-5">
            <div className="flex items-start gap-3">
              <Briefcase className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <dt className="text-xs text-brand-200">Jenis Paket</dt>
                <dd className="font-bold text-white">{selectedPackage}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <dt className="text-xs text-brand-200">Destinasi Pilihan</dt>
                <dd className="font-bold text-white">
                  {selectedDestinations.length > 0
                    ? selectedDestinations.join(", ")
                    : "Belum dipilih"}
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Users className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <dt className="text-xs text-brand-200">Estimasi Peserta</dt>
                <dd className="font-bold text-white">{participants}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Calendar className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
              <div>
                <dt className="text-xs text-brand-200">Rencana Tanggal</dt>
                <dd className="font-bold text-white">
                  {departureDate
                    ? `${departureDate}${returnDate ? ` s.d. ${returnDate}` : ""}`
                    : "Fleksibel / Menyusul"}
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-6 pt-5 border-t border-white/10 text-xs text-brand-100/80 leading-relaxed">
            Konsultasi dan pembuatan penawaran itinerary di Faaz Wisata{" "}
            <strong className="text-white">100% gratis</strong> tanpa komitmen
            pembayaran di awal.
          </div>
        </div>
      </aside>
    </div>
  );
}
