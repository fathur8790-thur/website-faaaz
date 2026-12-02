import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { TOUR_PACKAGES } from "@/data/packages";
import { buildWhatsAppUrl } from "@/data/site";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  CheckLine,
  HairlineGridBackdrop,
  SectionHead,
  StarOrnament,
} from "@/components/EditorialPrimitives";

export const metadata: Metadata = {
  title: "Paket Tour",
  description:
    "8 kategori paket wisata lengkap dari Faaz Wisata: Open Trip, Private Trip, Corporate Trip, Study Tour, Religi Tour, Family Gathering, Outbond, dan Honeymoon.",
};

export default function PaketPage() {
  return (
    <div className="bg-paper pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <HairlineGridBackdrop />

        <div className="relative z-10">
          <SectionHead
            number="01"
            label="Paket Tour"
            title="Delapan pilihan paket untuk setiap kebutuhan."
            description="Seluruh rute destinasi, durasi, armada, hingga pilihan akomodasi dapat disesuaikan dengan anggaran rombongan Anda."
          />

          {/* Packages List */}
          <div className="pt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
            {TOUR_PACKAGES.map((pkg) => {
              const waUrl = buildWhatsAppUrl(
                `Halo Faaz Wisata! Saya ingin berkonsultasi mengenai paket *${pkg.name}*. Mohon info rincian fasilitas dan estimasi biayanya.`
              );

              return (
                <article
                  key={pkg.slug}
                  id={pkg.slug}
                  className="group flex flex-col overflow-hidden rounded-[22px] bg-cream border border-hairline"
                >
                  {/* Photo Frame */}
                  <div className="p-3 pb-0">
                    <div className="relative h-60 sm:h-68 w-full overflow-hidden rounded-[6px] bg-night-card">
                      <Image
                        src={pkg.image}
                        alt={`Paket ${pkg.name} Faaz Wisata`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#140c06]/85 via-[#140c06]/15 to-transparent"
                      />

                      <div className="absolute top-0 inset-x-0 flex items-center justify-between px-4 py-3 bg-[#140c06]/36 backdrop-blur-md border-b border-cream/20 text-cream">
                        <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em]">
                          <StarOrnament size={8} variant="dark" />
                          <span>N° {pkg.number}</span>
                        </span>
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit">
                          {pkg.badge}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-5 right-5 text-cream">
                        <h2 className="font-editorial text-3xl leading-tight">
                          {pkg.name}
                        </h2>
                        <p className="text-xs text-cream/80 mt-0.5">
                          Ideal untuk: {pkg.audience}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Body */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="grid grid-cols-2 border-y border-hairline mb-4">
                        <div className="py-3 pr-3">
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                            Peserta
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-ink tabular-nums-editorial">
                            {pkg.minParticipants}
                          </p>
                        </div>
                        <div className="py-3 pl-3 border-l border-hairline">
                          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted">
                            Durasi
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-ink tabular-nums-editorial">
                            {pkg.durationRange}
                          </p>
                        </div>
                      </div>

                      <p className="text-[15px] text-muted leading-relaxed">
                        {pkg.description}
                      </p>

                      <ul className="mt-5 divide-y divide-hairline border-y border-hairline">
                        {pkg.highlights.map((item) => (
                          <li
                            key={item}
                            className="py-2.5 flex items-center gap-2.5 text-sm text-ink"
                          >
                            <CheckLine className="w-4 h-4 text-terracotta shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-5">
                      <Link
                        href={`/daftar?paket=${pkg.slug}`}
                        className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-sm transition-colors focus-editorial"
                      >
                        <span>Pilih Paket Ini</span>
                        <ArrowRightLine className="w-4 h-4" />
                      </Link>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-ink pb-0.5 border-b border-ink/70 hover:border-ink focus-editorial"
                      >
                        <span>Tanya WhatsApp</span>
                        <ArrowUpRightLine className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Custom Trip Banner */}
          <div className="mt-12 rounded-[22px] bg-night text-cream p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-hairline-dark">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit mb-2">
                Custom Itinerary
              </p>
              <h2 className="font-editorial text-2xl sm:text-4xl leading-tight">
                Butuh kombinasi paket atau agenda khusus?
              </h2>
              <p className="mt-2.5 text-[15px] text-night-muted leading-relaxed">
                Misalnya gabungan Study Tour + Outbond, atau Corporate Gathering
                + Gala Dinner di Bali. Sampaikan kebutuhan Anda dan kami
                susunkan penawarannya.
              </p>
            </div>
            <Link
              href="/daftar"
              className="inline-flex items-center justify-center gap-2 h-11 rounded-full bg-cream hover:bg-white text-ink font-semibold text-sm px-7 shrink-0 transition-colors focus-editorial"
            >
              <span>Rancang Custom Trip</span>
              <ArrowRightLine className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
