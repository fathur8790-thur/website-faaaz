"use client";

import { useState } from "react";
import { RotateCcw } from "lucide-react";
import { buildWhatsAppUrl } from "@/data/site";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  CheckLine,
  StarOrnament,
} from "./EditorialPrimitives";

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
      "Halo *Faaz Wisata*, ada pesan baru dari halaman Kontak:",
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
      <div className="rounded-[22px] bg-cream border border-hairline p-8 sm:p-10 text-center">
        <div className="w-14 h-14 rounded-full bg-ink text-cream flex items-center justify-center mx-auto mb-4">
          <CheckLine className="w-6 h-6" />
        </div>
        <h2 className="font-editorial text-3xl text-ink">
          Terima kasih atas pesan Anda.
        </h2>
        <p className="mt-2.5 text-[15px] text-muted max-w-md mx-auto leading-relaxed">
          Kenyamanan pelanggan adalah yang utama bagi kami. Klik tombol di bawah
          untuk meneruskan pesan Anda ke WhatsApp admin Faaz Wisata.
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-center gap-3">
          <a
            href={sentWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 h-11 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-sm px-7 transition-colors focus-editorial"
          >
            <span>Teruskan via WhatsApp</span>
            <ArrowUpRightLine className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() => {
              setSentWaUrl(null);
              setMessage("");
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
          role="status"
          className="rounded-full bg-paper border border-terracotta px-5 py-3 text-sm font-medium text-terracotta"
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
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama Anda"
            className="w-full h-12 rounded-full border border-hairline bg-paper px-4 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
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
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@contoh.com"
            className="w-full h-12 rounded-full border border-hairline bg-paper px-4 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-subject"
          className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
        >
          Topik Pesan
        </label>
        <select
          id="contact-subject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="w-full h-12 rounded-full border border-hairline bg-paper px-4 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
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
          className="block text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-1.5"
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
          className="w-full rounded-[22px] border border-hairline bg-paper px-4 py-3 text-[15px] font-medium text-ink focus:outline-none focus-editorial"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 h-11 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-sm px-8 transition-colors cursor-pointer focus-editorial"
      >
        <span>Kirim Pesan</span>
        <ArrowRightLine className="w-4 h-4" />
      </button>
    </form>
  );
}
