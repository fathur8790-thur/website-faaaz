"use client";

import { useState, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { Loader2, RotateCcw } from "lucide-react";
import { DESTINATIONS } from "@/data/destinations";
import { TOUR_PACKAGES } from "@/data/packages";
import { PARTICIPANT_OPTIONS, buildWhatsAppUrl } from "@/data/site";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  CheckLine,
  StarOrnament,
} from "./EditorialPrimitives";
import EditorialSelect from "./EditorialSelect";
import EditorialDatePicker, {
  formatEditorialDate,
} from "./EditorialDatePicker";

interface BookingSubmitResult {
  waUrl: string;
  deliveredToEmail: boolean;
  notice?: string;
}

export default function BookingPlannerForm() {
  const searchParams = useSearchParams();
  const initialDestSlug = searchParams.get("destinasi") ?? "";
  const initialPkgSlug = searchParams.get("paket") ?? "";
  const initialPax = searchParams.get("peserta") ?? "2–5 Orang";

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
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [errorField, setErrorField] = useState<
    "name" | "phone" | "email" | "destinations" | "returnDate" | null
  >(null);
  const errorBannerRef = useRef<HTMLDivElement | null>(null);
  const [submitResult, setSubmitResult] = useState<BookingSubmitResult | null>(
    null
  );

  function reportValidationError(
    message: string,
    field: "name" | "phone" | "email" | "destinations" | "returnDate" | null = null
  ) {
    setErrorMsg(message);
    setErrorField(field);
    window.requestAnimationFrame(() => {
      errorBannerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorBannerRef.current?.focus({ preventScroll: true });
    });
  }

  function toggleDestination(name: string) {
    setSelectedDestinations((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  }

  function handleDepartureChange(nextDate: string) {
    setDepartureDate(nextDate);
    if (nextDate && returnDate && returnDate < nextDate) {
      setReturnDate("");
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg("");
    setErrorField(null);

    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedNotes = notes.trim();
    const cleanPhone = trimmedPhone.replace(/[\s\-+()]/g, "");

    if (!trimmedName) {
      reportValidationError("Mohon lengkapi nama lengkap Anda.", "name");
      return;
    }
    if (!/^\d{9,15}$/.test(cleanPhone)) {
      reportValidationError(
        "Nomor WhatsApp/HP harus terdiri dari 9–15 digit angka.",
        "phone"
      );
      return;
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      reportValidationError("Format alamat email tidak valid.", "email");
      return;
    }
    if (selectedDestinations.length === 0) {
      reportValidationError(
        "Pilih minimal 1 destinasi wisata yang ingin dituju.",
        "destinations"
      );
      return;
    }
    if (departureDate && returnDate && returnDate < departureDate) {
      reportValidationError(
        "Tanggal kepulangan tidak boleh lebih awal dari keberangkatan.",
        "returnDate"
      );
      return;
    }

    const lines = [
      "Halo *Faaz Wisata*, saya ingin merencanakan perjalanan wisata dengan rincian berikut:",
      "",
      `*Nama:* ${trimmedName}`,
      `*No. WhatsApp:* ${trimmedPhone}`,
      trimmedEmail ? `*Email:* ${trimmedEmail}` : null,
      `*Jenis Paket:* ${selectedPackage}`,
      `*Destinasi Pilihan:* ${selectedDestinations.join(", ")}`,
      `*Estimasi Peserta:* ${participants}`,
      departureDate
        ? `*Rencana Berangkat:* ${formatEditorialDate(departureDate, "long")}`
        : null,
      returnDate
        ? `*Rencana Pulang:* ${formatEditorialDate(returnDate, "long")}`
        : null,
      trimmedNotes ? `*Catatan Tambahan:* ${trimmedNotes}` : null,
      "",
      "Mohon info rekomendasi itinerary dan estimasi biayanya. Terima kasih!",
    ].filter(Boolean);

    const waUrl = buildWhatsAppUrl(lines.join("\n"));

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: trimmedName,
          phone: trimmedPhone,
          email: trimmedEmail,
          selectedPackage,
          selectedDestinations,
          participants,
          departureDate,
          returnDate,
          notes: trimmedNotes,
          honeypot,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };

      if (res.status === 400) {
        reportValidationError(
          data.error || "Mohon periksa kembali isian formulir Anda."
        );
        return;
      }

      if (res.ok && data.ok) {
        setSubmitResult({
          waUrl,
          deliveredToEmail: true,
        });
        return;
      }

      setSubmitResult({
        waUrl,
        deliveredToEmail: false,
        notice:
          data.error ||
          "Layanan email sedang tidak tersedia saat ini. Ringkasan rencana trip tetap siap dikirim lewat WhatsApp.",
      });
    } catch {
      setSubmitResult({
        waUrl,
        deliveredToEmail: false,
        notice:
          "Koneksi terputus saat mengirim email. Ringkasan rencana trip tetap siap dikirim lewat WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
      <div className="lg:col-span-2">
        {submitResult ? (
          <div className="rounded-[22px] bg-cream border border-hairline p-8 sm:p-10 text-center">
            <div className="w-14 h-14 rounded-full bg-ink text-cream flex items-center justify-center mx-auto mb-5">
              <CheckLine className="w-6 h-6" />
            </div>
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
              {submitResult.deliveredToEmail ? "Terkirim ke Inbox" : "Siap Dikirim"}
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl text-ink">
              {submitResult.deliveredToEmail
                ? "Rencana trip Anda telah masuk ke tim kami."
                : "Rencana trip Anda sudah siap."}
            </h2>
            <p className="mt-3 text-[15px] text-muted max-w-md mx-auto leading-relaxed">
              {submitResult.deliveredToEmail
                ? "Rincian rencana perjalanan telah dikirim ke inbox email Faaz Wisata. Anda juga bisa melanjutkan langsung via WhatsApp agar konsultasi lebih cepat."
                : submitResult.notice}
            </p>

            <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href={submitResult.waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-sm px-7 transition-colors focus-editorial"
              >
                <span>
                  {submitResult.deliveredToEmail
                    ? "Lanjutkan juga via WhatsApp"
                    : "Kirim via WhatsApp"}
                </span>
                <ArrowUpRightLine className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setSubmitResult(null);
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
            {/* Hidden anti-spam honeypot field */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0 pointer-events-none"
            >
              <label htmlFor="reg-website">Website</label>
              <input
                id="reg-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </div>

            {errorMsg && (
              <div
                ref={errorBannerRef}
                id="booking-error"
                role="alert"
                tabIndex={-1}
                className="rounded-2xl bg-paper border border-terracotta px-5 py-3.5 text-sm font-semibold text-terracotta focus:outline-none focus-editorial"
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
                    aria-invalid={errorField === "name" || undefined}
                    aria-describedby={errorField === "name" ? "booking-error" : undefined}
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (errorField === "name") setErrorField(null);
                    }}
                    placeholder="Contoh: Budi Santoso"
                    className={`w-full h-12 rounded-full border bg-paper px-4 text-base font-medium text-ink focus:outline-none focus-editorial ${
                      errorField === "name" ? "border-terracotta" : "border-hairline"
                    }`}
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
                    aria-invalid={errorField === "phone" || undefined}
                    aria-describedby={errorField === "phone" ? "booking-error" : undefined}
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errorField === "phone") setErrorField(null);
                    }}
                    placeholder="081234567890"
                    className={`w-full h-12 rounded-full border bg-paper px-4 text-base font-medium text-ink focus:outline-none focus-editorial ${
                      errorField === "phone" ? "border-terracotta" : "border-hairline"
                    }`}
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
                    aria-invalid={errorField === "email" || undefined}
                    aria-describedby={errorField === "email" ? "booking-error" : undefined}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errorField === "email") setErrorField(null);
                    }}
                    placeholder="nama@email.com (untuk pengiriman penawaran)"
                    className={`w-full h-12 rounded-full border bg-paper px-4 text-base font-medium text-ink focus:outline-none focus-editorial ${
                      errorField === "email" ? "border-terracotta" : "border-hairline"
                    }`}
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
                    id="reg-pax-label"
                    htmlFor="reg-pax"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5 cursor-pointer"
                  >
                    Peserta
                  </label>
                  <EditorialSelect
                    id="reg-pax"
                    ariaLabelledBy="reg-pax-label"
                    variant="field"
                    value={participants}
                    onChange={setParticipants}
                    options={PARTICIPANT_OPTIONS}
                    placeholder="Pilih peserta"
                    disabled={isSubmitting}
                    minPopoverWidth={260}
                  />
                </div>
                <div>
                  <label
                    id="reg-depart-label"
                    htmlFor="reg-depart"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5 cursor-pointer"
                  >
                    Berangkat
                  </label>
                  <EditorialDatePicker
                    id="reg-depart"
                    ariaLabelledBy="reg-depart-label"
                    value={departureDate}
                    onChange={handleDepartureChange}
                    rangeStart={departureDate}
                    rangeEnd={returnDate}
                    placeholder="Pilih tanggal"
                    disabled={isSubmitting}
                  />
                </div>
                <div>
                  <label
                    id="reg-return-label"
                    htmlFor="reg-return"
                    className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5 cursor-pointer"
                  >
                    Pulang
                  </label>
                  <EditorialDatePicker
                    id="reg-return"
                    ariaLabelledBy="reg-return-label"
                    value={returnDate}
                    onChange={setReturnDate}
                    minDate={departureDate || undefined}
                    rangeStart={departureDate}
                    rangeEnd={returnDate}
                    placeholder="Pilih tanggal"
                    disabled={isSubmitting}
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
              disabled={isSubmitting}
              className="btn-press w-full inline-flex items-center justify-center gap-2.5 h-12 rounded-full bg-ink hover:bg-ink-strong disabled:opacity-60 disabled:cursor-not-allowed text-cream font-semibold text-[15px] px-8 transition-colors cursor-pointer focus-editorial"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Mengirim Rencana Trip...</span>
                </>
              ) : (
                <>
                  <span>Kirim &amp; Siapkan Rencana Trip</span>
                  <ArrowRightLine className="w-4 h-4" />
                </>
              )}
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
                <h2 className="mt-1 font-editorial text-2xl sm:text-3xl text-cream">
                  Ringkasan Rencana Anda
                </h2>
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
                    ? `${formatEditorialDate(departureDate, "short")}${
                        returnDate
                          ? ` – ${formatEditorialDate(returnDate, "short")}`
                          : ""
                      }`
                    : returnDate
                    ? formatEditorialDate(returnDate, "short")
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
