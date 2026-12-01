"use client";

import { useState } from "react";
import { Send, CheckCircle2, MessageCircle, RotateCcw } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";

export default function ContactFeedbackForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Konsultasi Paket Wisata");
  const [message, setMessage] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [sentWaUrl, setSentWaUrl] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg("");

    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMsg("Mohon lengkapi nama, email, dan pesan Anda.");
      return;
    }

    const body = [
      `Halo *Faaz Wisata*, ada pesan baru dari halaman Kontak:`,
      "",
      `*Nama:* ${name.trim()}`,
      `*Email:* ${email.trim()}`,
      `*Topik:* ${subject}`,
      `*Pesan:* ${message.trim()}`,
    ].join("\n");

    setSentWaUrl(buildWhatsAppUrl(body));
  }

  if (sentWaUrl) {
    return (
      <div className="rounded-3xl bg-white border border-emerald-200 p-8 sm:p-10 text-center shadow-[0_14px_45px_rgba(14,77,74,0.06)]">
        <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto mb-4">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h2 className="text-2xl font-extrabold text-brand-900">
          Terima Kasih atas Pesan Anda!
        </h2>
        <p className="mt-2.5 text-sm text-muted max-w-md mx-auto leading-relaxed">
          Kenyamanan pelanggan adalah yang utama bagi kami. Klik tombol di bawah
          untuk meneruskan pesan Anda langsung ke admin Faaz Wisata via
          WhatsApp.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={sentWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-7 py-3.5 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Teruskan via WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setSentWaUrl(null);
              setMessage("");
            }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-surface hover:bg-brand-50 text-brand-800 border border-brand-900/10 font-semibold text-sm px-6 py-3.5 transition-colors cursor-pointer"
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
      className="rounded-3xl bg-white border border-brand-900/10 p-6 sm:p-8 shadow-[0_14px_45px_rgba(14,77,74,0.06)] space-y-5"
    >
      <div>
        <h2 className="text-2xl font-extrabold text-brand-900">
          Kritik, Saran &amp; Pertanyaan
        </h2>
        <p className="mt-1 text-sm text-muted">
          Masukan Anda sangat berarti untuk meningkatkan kualitas layanan Faaz
          Wisata.
        </p>
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm font-medium text-red-700"
        >
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
          >
            Nama Lengkap *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Anda"
            className="w-full rounded-xl border border-brand-900/15 bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
          >
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@contoh.com"
            className="w-full rounded-xl border border-brand-900/15 bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
        >
          Topik Pesan
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full rounded-xl border border-brand-900/15 bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
        >
          <option value="Konsultasi Paket Wisata">Konsultasi Paket Wisata</option>
          <option value="Penawaran Rombongan / Corporate">
            Penawaran Rombongan / Corporate
          </option>
          <option value="Kritik & Saran Layanan">Kritik &amp; Saran Layanan</option>
          <option value="Kerja Sama & Kemitraan">Kerja Sama &amp; Kemitraan</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold uppercase tracking-wider text-muted mb-1.5"
        >
          Pesan Anda *
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tuliskan pertanyaan, kritik, atau saran Anda di sini..."
          className="w-full rounded-xl border border-brand-900/15 bg-surface px-4 py-3 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-brand-500/35 focus:border-brand-600"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm px-8 py-3.5 shadow-md shadow-brand-900/15 transition-colors cursor-pointer"
      >
        <Send className="w-4 h-4" />
        <span>Kirim Pesan</span>
      </button>
    </form>
  );
}
