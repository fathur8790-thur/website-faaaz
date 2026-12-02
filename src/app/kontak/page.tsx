import type { Metadata } from "next";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import ContactFeedbackForm from "@/components/ContactFeedbackForm";
import {
  ArrowUpRightLine,
  HairlineGridBackdrop,
  SectionHead,
} from "@/components/EditorialPrimitives";

export const metadata: Metadata = {
  title: "Kontak & Kritik Saran",
  description:
    "Hubungi tim Faaz Wisata melalui WhatsApp, email, Instagram, atau kirim kritik dan saran untuk layanan perjalanan wisata Anda.",
};

export default function KontakPage() {
  return (
    <div className="relative bg-paper pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <HairlineGridBackdrop />

        <div className="relative z-10">
          <SectionHead
            number="01"
            label="Hubungi Kami"
            title="Siap membantu rencana perjalanan Anda."
            description="Tanyakan jadwal keberangkatan, penawaran rombongan, atau sampaikan kritik dan saran untuk layanan kami."
          />

          <div className="pt-8 grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            {/* Night Contact Card */}
            <div className="lg:col-span-2">
              <div className="rounded-[22px] bg-night text-cream p-7 sm:p-8 border border-hairline-dark">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit">
                  Kontak Resmi
                </p>
                <h2 className="mt-1.5 font-editorial text-3xl">
                  {SITE_CONFIG.legalName}
                </h2>

                <dl className="mt-6 divide-y divide-hairline-dark text-sm">
                  <div className="py-4">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-night-muted">
                      WhatsApp &amp; Telepon
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={buildWhatsAppUrl(
                          "Halo Faaz Wisata, saya ingin bertanya tentang paket wisata."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-editorial text-2xl text-cream hover:text-terracotta-lit transition-colors"
                      >
                        {SITE_CONFIG.whatsappDisplay}
                      </a>
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-night-muted">
                      Email Resmi
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-base font-medium text-cream hover:text-terracotta-lit transition-colors break-all"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-night-muted">
                      Jam Operasional
                    </dt>
                    <dd className="mt-1 text-base font-medium text-cream">
                      {SITE_CONFIG.operatingHours}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-night-muted">
                      Cakupan Layanan
                    </dt>
                    <dd className="mt-1 text-base font-medium text-cream">
                      {SITE_CONFIG.baseLocation}
                    </dd>
                  </div>
                </dl>

                <div className="pt-5 border-t border-hairline-dark flex flex-wrap gap-3">
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink px-4 py-2 text-xs font-semibold border border-hairline-dark transition-colors"
                  >
                    <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                    <ArrowUpRightLine className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink px-4 py-2 text-xs font-semibold border border-hairline-dark transition-colors"
                  >
                    <span>TikTok Resmi</span>
                    <ArrowUpRightLine className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Feedback Form */}
            <div className="lg:col-span-2">
              <ContactFeedbackForm />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
