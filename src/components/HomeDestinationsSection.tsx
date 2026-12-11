import Link from "next/link";
import { DESTINATIONS, type Destination } from "@/data/destinations";
import DestinationCard from "./DestinationCard";
import { ArrowRightLine, SectionHead } from "./EditorialPrimitives";

const ICONIC_SLUGS = ["yogyakarta", "bromo", "bali", "bandung"] as const;

export default function HomeDestinationsSection() {
  const iconicDestinations = ICONIC_SLUGS.map((slug) =>
    DESTINATIONS.find((d) => d.slug === slug)
  ).filter((d): d is Destination => Boolean(d));

  const remainingCount = Math.max(
    0,
    DESTINATIONS.length - iconicDestinations.length
  );

  return (
    <section id="destinasi" className="relative">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 sm:py-24">
        <SectionHead
          number="02"
          label="Destinasi"
          title="Destinasi ikonik pilihan dari Jawa hingga Bali."
          description="Empat rute terfavorit sebagai gambaran awal, mulai dari warisan budaya Yogyakarta, fajar Gunung Bromo, pesona Bali, hingga kesejukan Bandung."
        />

        {/* Mobile: Horizontal Swipe Row | Desktop/Tablet: 1 Clean Row of 4 Iconic Cards */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
          {iconicDestinations.map((dest, idx) => (
            <div
              key={dest.slug}
              className="w-[78vw] max-w-[310px] md:w-auto md:max-w-none shrink-0 snap-start"
            >
              <DestinationCard destination={dest} index={idx} />
            </div>
          ))}
        </div>

        {/* Bottom Editorial CTA Bar */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-hairline">
          <p className="text-base text-muted text-pretty-editorial">
            Masih ada{" "}
            <strong className="font-semibold text-ink">
              {remainingCount} destinasi lainnya
            </strong>{" "}
            seperti Dieng, Kawah Ijen, Borobudur, Pacitan, hingga Pangandaran.
          </p>

          <Link
            href="/destinasi"
            className="btn-press group inline-flex items-center justify-center gap-2.5 h-11 px-6 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] shrink-0 self-start sm:self-auto transition-all duration-200 hover:-translate-y-px focus-editorial"
          >
            <span>Jelajahi semua {DESTINATIONS.length} destinasi</span>
            <ArrowRightLine className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
