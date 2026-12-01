import type { Metadata } from "next";
import { Suspense } from "react";
import { Compass } from "lucide-react";
import BookingPlannerForm from "@/components/BookingPlannerForm";

export const metadata: Metadata = {
  title: "Rencanakan Trip",
  description:
    "Susun rencana perjalanan wisata Anda bersama Faaz Wisata — pilih destinasi Nusantara, kategori paket tour, tanggal, dan jumlah peserta untuk konsultasi cepat.",
};

export default function DaftarPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
            <Compass className="w-4 h-4" />
            Trip Planner &amp; Pendaftaran
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-900">
            Rencanakan Perjalanan Anda
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted leading-relaxed">
            Pilih destinasi impian, kategori paket tour, serta perkiraan jumlah
            peserta. Ringkasan rencana Anda otomatis disiapkan untuk konsultasi
            langsung dengan tim Faaz Wisata.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-3xl bg-white border border-brand-900/10 p-10 text-center text-sm text-muted">
              Memuat perencana perjalanan...
            </div>
          }
        >
          <BookingPlannerForm />
        </Suspense>
      </div>
    </div>
  );
}
