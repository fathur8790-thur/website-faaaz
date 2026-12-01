import type { Metadata } from "next";
import { Phone, Mail, Clock, MapPin, MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import ContactFeedbackForm from "@/components/ContactFeedbackForm";

export const metadata: Metadata = {
  title: "Kontak & Kritik Saran",
  description:
    "Hubungi tim Faaz Wisata melalui WhatsApp, email, Instagram, atau kirim kritik dan saran untuk layanan perjalanan wisata Anda.",
};

export default function KontakPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
            <MessageCircle className="w-4 h-4" />
            Hubungi Kami
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-900">
            Siap Membantu Rencana Perjalanan Anda
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed">
            Punya pertanyaan mengenai jadwal keberangkatan, penawaran rombongan,
            atau ingin menyampaikan kritik &amp; saran? Kami senang mendengar
            dari Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-3xl bg-brand-900 text-white p-7 shadow-xl shadow-brand-900/10 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-400">
                  Kontak Resmi
                </p>
                <h2 className="mt-1.5 text-2xl font-extrabold">
                  {SITE_CONFIG.legalName}
                </h2>
              </div>

              <ul className="space-y-4 text-sm">
                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-200">WhatsApp &amp; Telepon</p>
                    <a
                      href={buildWhatsAppUrl(
                        "Halo Faaz Wisata, saya ingin bertanya tentang paket wisata."
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-white hover:text-gold-400 transition-colors"
                    >
                      {SITE_CONFIG.whatsappDisplay}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-200">Email Resmi</p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-bold text-white hover:text-gold-400 transition-colors break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-200">Jam Operasional</p>
                    <p className="font-bold text-white">
                      {SITE_CONFIG.operatingHours}
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-gold-400" />
                  </div>
                  <div>
                    <p className="text-xs text-brand-200">Cakupan Layanan</p>
                    <p className="font-bold text-white">
                      {SITE_CONFIG.baseLocation}
                    </p>
                  </div>
                </li>
              </ul>

              <div className="pt-5 border-t border-white/10 flex flex-wrap gap-2.5">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  Instagram {SITE_CONFIG.instagramHandle}
                </a>
                <a
                  href={SITE_CONFIG.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-white transition-colors"
                >
                  TikTok Resmi
                </a>
              </div>
            </div>
          </div>

          {/* Feedback Form */}
          <div className="lg:col-span-7">
            <ContactFeedbackForm />
          </div>
        </div>
      </div>
    </div>
  );
}
