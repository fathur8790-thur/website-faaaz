import type { Metadata } from "next";
import DestinationCatalog from "@/components/DestinationCatalog";
import {
  HairlineGridBackdrop,
  SectionHead,
} from "@/components/EditorialPrimitives";

export const metadata: Metadata = {
  title: "Destinasi Wisata",
  description:
    "Jelajahi 12 destinasi wisata unggulan di Jawa dan Bali bersama Faaz Wisata — Yogyakarta, Gunung Bromo, Magelang, Bali, Bandung, Jakarta, Banyuwangi, Semarang, Wonosobo, Dieng, Pacitan, dan Pangandaran.",
};

export default function DestinasiPage() {
  return (
    <div className="relative bg-paper pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="relative max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <HairlineGridBackdrop />

        <div className="relative z-10">
          <SectionHead
            number="01"
            label="Katalog Destinasi"
            title="Destinasi wisata pilihan Indonesia."
            description="Temukan inspirasi perjalanan untuk liburan keluarga, study tour, open trip, maupun corporate gathering."
          />

          <div className="pt-8">
            <DestinationCatalog />
          </div>
        </div>
      </div>
    </div>
  );
}
