import type { Metadata } from "next";
import { Suspense } from "react";
import BookingPlannerForm from "@/components/BookingPlannerForm";
import { SectionHead } from "@/components/EditorialPrimitives";

export const metadata: Metadata = {
  title: "Rencanakan Trip",
  description:
    "Susun rencana perjalanan wisata Anda bersama Faaz Wisata — pilih destinasi Nusantara, kategori paket tour, tanggal, dan jumlah peserta untuk konsultasi cepat.",
};

export default function DaftarPage() {
  return (
    <div className="surface-gradient-warm pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHead
          number="01"
          label="Trip Planner"
          title="Rencanakan perjalanan Anda."
          description="Pilih destinasi impian, format paket tour, dan jumlah peserta. Ringkasan rencana disiapkan otomatis untuk konsultasi admin."
        />

        <Suspense
          fallback={
            <div className="rounded-[22px] bg-cream/85 border border-hairline p-10 text-center text-sm text-muted">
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
