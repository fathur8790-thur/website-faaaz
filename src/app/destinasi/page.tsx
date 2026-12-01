import type { Metadata } from "next";
import { Compass } from "lucide-react";
import DestinationCatalog from "@/components/DestinationCatalog";

export const metadata: Metadata = {
  title: "Destinasi Wisata",
  description:
    "Jelajahi 12 destinasi wisata unggulan di Jawa dan Bali bersama Faaz Wisata — Yogyakarta, Gunung Bromo, Magelang, Bali, Bandung, Jakarta, Banyuwangi, Semarang, Wonosobo, Dieng, Pacitan, dan Pangandaran.",
};

export default function DestinasiPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="max-w-3xl mb-10">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-gold-600 mb-3">
            <Compass className="w-4 h-4" />
            Katalog Destinasi Nusantara
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-brand-900">
            Destinasi Wisata Pilihan Indonesia
          </h1>
          <p className="mt-4 text-base sm:text-lg text-muted leading-relaxed">
            Temukan inspirasi perjalanan terbaik untuk liburan keluarga, study
            tour, open trip, maupun corporate gathering. Setiap destinasi
            memiliki detail highlight dan rekomendasi paket khusus.
          </p>
        </div>

        <DestinationCatalog />
      </div>
    </div>
  );
}
