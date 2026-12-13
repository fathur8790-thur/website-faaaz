import type { Metadata } from "next";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import ContactFeedbackForm from "@/components/ContactFeedbackForm";
import {
  ArrowUpRightLine,
  SectionHead,
} from "@/components/EditorialPrimitives";
import { CopyActionButton } from "@/components/MicroInteractions";

export const metadata: Metadata = {
  title: "Kontak & Kritik Saran",
  description:
    "Hubungi tim Faaz Wisata melalui WhatsApp, email, Instagram, atau kirim kritik dan saran untuk layanan perjalanan wisata Anda.",
};

export default function KontakPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHead
          as="h1"
          number="01"
          label="Hubungi Kami"
          title="Siap membantu rencana perjalanan Anda."
          description="Tanyakan jadwal keberangkatan, penawaran rombongan, atau sampaikan kritik dan saran untuk layanan kami."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Night Contact Card */}
          <div className="lg:col-span-5">
            <div className="surface-gradient-night rounded-[24px] text-cream p-7 sm:p-8 border border-hairline-dark overflow-hidden shadow-[0_18px_48px_rgba(15,28,26,0.14)]">
              <div className="relative z-10">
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
                    <dd className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={buildWhatsAppUrl(
                          "Halo Faaz Wisata, saya ingin bertanya tentang paket wisata."
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-editorial text-2xl text-cream underline decoration-cream/35 underline-offset-4 hover:text-terracotta-lit hover:decoration-terracotta-lit transition-colors focus-editorial"
                      >
                        {SITE_CONFIG.whatsappDisplay}
                      </a>
                      <CopyActionButton
                        text={SITE_CONFIG.whatsappDisplay}
                        label="nomor WhatsApp"
                        variant="dark"
                      />
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-night-muted">
                      Email Resmi
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap items-center justify-between gap-2">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="text-base font-medium text-cream underline decoration-cream/35 underline-offset-4 hover:text-terracotta-lit hover:decoration-terracotta-lit transition-colors break-all focus-editorial"
                      >
                        {SITE_CONFIG.email}
                      </a>
                      <CopyActionButton
                        text={SITE_CONFIG.email}
                        label="alamat email"
                        variant="dark"
                      />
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
                    className="btn-press inline-flex items-center gap-1.5 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink px-4 py-2.5 text-xs font-semibold border border-hairline-dark transition-colors focus-editorial"
                  >
                    <span>Instagram {SITE_CONFIG.instagramHandle}</span>
                    <ArrowUpRightLine className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={SITE_CONFIG.tiktokUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press inline-flex items-center gap-1.5 rounded-full bg-cream/10 hover:bg-cream text-cream hover:text-ink px-4 py-2.5 text-xs font-semibold border border-hairline-dark transition-colors focus-editorial"
                  >
                    <span>TikTok {SITE_CONFIG.tiktokHandle}</span>
                    <ArrowUpRightLine className="w-3.5 h-3.5" />
                  </a>
                </div>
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
