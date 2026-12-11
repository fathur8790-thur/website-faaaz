"use client";

import { useState, useRef } from "react";
import { Loader2, RotateCcw } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  CheckLine,
  StarOrnament,
} from "./EditorialPrimitives";
import EditorialSelect, { type SelectOption } from "./EditorialSelect";

const CONTACT_TOPIC_OPTIONS: SelectOption[] = [
  {
    value: "Konsultasi Paket Wisata",
    label: "Konsultasi Paket Wisata",
    description: "Tanya jadwal, rute, atau estimasi harga",
  },
  {
    value: "Penawaran Rombongan / Corporate",
    label: "Penawaran Rombongan / Corporate",
    description: "Study tour, instansi, atau gathering perusahaan",
  },
  {
    value: "Kritik & Saran Layanan",
    label: "Kritik & Saran Layanan",
    description: "Masukan untuk peningkatan kualitas perjalanan",
  },
  {
    value: "Kerja Sama & Kemitraan",
    label: "Kerja Sama & Kemitraan",
    description: "Kolaborasi hotel, armada, atau event",
  },
];

interface ContactSubmitResult {
  waUrl: string;
  deliveredToEmail: boolean;
  notice?: string;
}

export default function ContactFeedbackForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Konsultasi Paket Wisata");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [errorField, setErrorField] = useState<"name" | "email" | "message" | null>(
    null
  );
  const errorBannerRef = useRef<HTMLDivElement | null>(null);
  const [submitResult, setSubmitResult] = useState<ContactSubmitResult | null>(
    null
  );

  function reportValidationError(
    msg: string,
    field: "name" | "email" | "message" | null = null
  ) {
    setErrorMsg(msg);
    setErrorField(field);
    window.requestAnimationFrame(() => {
      errorBannerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      errorBannerRef.current?.focus({ preventScroll: true });
    });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (isSubmitting) return;
    setErrorMsg("");
    setErrorField(null);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      reportValidationError("Mohon lengkapi nama lengkap Anda.", "name");
      return;
    }

    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      reportValidationError("Mohon masukkan alamat email yang valid.", "email");
      return;
    }

    if (trimmedMessage.length < 5) {
      reportValidationError("Pesan wajib diisi minimal 5 karakter.", "message");
      return;
    }

    const waBody = [
      "Halo *Faaz Wisata*, ada pesan baru dari halaman Kontak:",
      "",
      `*Nama:* ${trimmedName}`,
      `*Email:* ${trimmedEmail}`,
      `*Topik:* ${subject}`,
      `*Pesan:* ${trimmedMessage}`,
    ].join("\n");
    const waUrl = buildWhatsAppUrl(waBody);

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject,
          message: trimmedMessage,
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
          "Layanan email sedang tidak tersedia saat ini. Silakan teruskan pesan Anda lewat WhatsApp.",
      });
    } catch {
      setSubmitResult({
        waUrl,
        deliveredToEmail: false,
        notice:
          "Koneksi terputus saat mengirim email. Silakan teruskan pesan Anda lewat WhatsApp.",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  if (submitResult) {
    return (
      <div className="rounded-[22px] bg-cream border border-hairline p-8 sm:p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-ink text-cream flex items-center justify-center mx-auto mb-4">
          <CheckLine className="w-6 h-6" />
        </div>
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
          {submitResult.deliveredToEmail ? "Terkirim ke Inbox" : "Siap Dikirim"}
        </p>
        <h2 className="mt-2 font-editorial text-3xl text-ink">
          {submitResult.deliveredToEmail
            ? "Pesan Anda telah masuk ke tim kami."
            : "Terima kasih atas pesan Anda."}
        </h2>
        <p className="mt-2.5 text-[15px] text-muted max-w-md mx-auto leading-relaxed">
          {submitResult.deliveredToEmail
            ? "Pesan Anda sudah diteruskan ke email resmi Faaz Wisata. Bila ingin respons lebih cepat, Anda juga bisa langsung menyapa kami via WhatsApp."
            : submitResult.notice}
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={submitResult.waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex items-center justify-center gap-2 h-11 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-sm px-7 transition-colors focus-editorial"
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
              setMessage("");
              setErrorMsg("");
            }}
            className="inline-flex items-center justify-center gap-2 h-11 rounded-full border border-hairline bg-paper hover:bg-white text-ink font-semibold text-sm px-6 transition-colors cursor-pointer focus-editorial"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Tulis Pesan Lain</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-[24px] bg-cream/85 backdrop-blur-sm border border-hairline p-6 sm:p-8 space-y-5 shadow-[0_14px_40px_rgba(15,41,39,0.05)]"
    >
      {/* Hidden anti-spam honeypot field */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0 pointer-events-none"
      >
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div>
        <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-2">
          <StarOrnament size={9} variant="light" />
          <span>Formulir Pesan</span>
        </div>
        <h2 className="font-editorial text-3xl text-ink">
          Kritik, Saran &amp; Pertanyaan
        </h2>
        <p className="mt-1 text-sm text-muted">
          Masukan Anda sangat berarti untuk meningkatkan kualitas layanan kami.
        </p>
      </div>

      {errorMsg && (
        <div
          ref={errorBannerRef}
          id="contact-error"
          role="alert"
          tabIndex={-1}
          className="rounded-2xl bg-paper border border-terracotta px-5 py-3.5 text-sm font-semibold text-terracotta focus:outline-none focus-editorial"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
          >
            Nama Lengkap *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            aria-invalid={errorField === "name" || undefined}
            aria-describedby={errorField === "name" ? "contact-error" : undefined}
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errorField === "name") setErrorField(null);
            }}
            placeholder="Nama Anda"
            className={`w-full h-12 rounded-full border bg-paper px-4 text-base font-medium text-ink focus:outline-none focus-editorial ${
              errorField === "name" ? "border-terracotta" : "border-hairline"
            }`}
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
          >
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            aria-invalid={errorField === "email" || undefined}
            aria-describedby={errorField === "email" ? "contact-error" : undefined}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorField === "email") setErrorField(null);
            }}
            placeholder="email@contoh.com"
            className={`w-full h-12 rounded-full border bg-paper px-4 text-base font-medium text-ink focus:outline-none focus-editorial ${
              errorField === "email" ? "border-terracotta" : "border-hairline"
            }`}
          />
        </div>
      </div>

      <div>
        <label
          id="contact-subject-label"
          htmlFor="contact-subject"
          className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5 cursor-pointer"
        >
          Topik Pesan
        </label>
        <EditorialSelect
          id="contact-subject"
          ariaLabelledBy="contact-subject-label"
          variant="field"
          value={subject}
          onChange={setSubject}
          options={CONTACT_TOPIC_OPTIONS}
          placeholder="Pilih topik pesan"
          disabled={isSubmitting}
          minPopoverWidth={280}
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
        >
          Pesan Anda *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          aria-invalid={errorField === "message" || undefined}
          aria-describedby={errorField === "message" ? "contact-error" : undefined}
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errorField === "message") setErrorField(null);
          }}
          placeholder="Tuliskan pertanyaan, kritik, atau saran Anda di sini..."
          className={`w-full rounded-[22px] border bg-paper px-4 py-3 text-base font-medium text-ink focus:outline-none focus-editorial ${
            errorField === "message" ? "border-terracotta" : "border-hairline"
          }`}
        />
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="btn-press w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 rounded-full bg-ink hover:bg-ink-strong disabled:opacity-60 disabled:cursor-not-allowed text-cream font-semibold text-sm px-8 transition-colors cursor-pointer focus-editorial"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Mengirim Pesan...</span>
          </>
        ) : (
          <>
            <span>Kirim Pesan</span>
            <ArrowRightLine className="w-4 h-4" />
          </>
        )}
      </button>
    </form>
  );
}
