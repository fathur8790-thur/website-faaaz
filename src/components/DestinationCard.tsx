import Link from "next/link";
import Image from "next/image";
import type { Destination } from "@/data/destinations";
import { ArrowRightLine, StarOrnament } from "./EditorialPrimitives";

interface DestinationCardProps {
  destination: Destination;
  index?: number;
  priority?: boolean;
}

export default function DestinationCard({
  destination,
  index,
  priority = false,
}: DestinationCardProps) {
  const numberLabel =
    index !== undefined ? `N° ${String(index + 1).padStart(2, "0")}` : destination.region;

  return (
    <Link
      href={`/destinasi/${destination.slug}`}
      className="group relative block overflow-hidden rounded-[14px] bg-night-card text-cream focus-editorial shadow-[0_12px_34px_rgba(15,41,39,0.1)]"
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden">
        <Image
          src={destination.image}
          alt={`Wisata ${destination.name}, ${destination.province}`}
          fill
          priority={priority}
          sizes="(max-width: 767px) 78vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
        />

        {/* Editorial top-to-bottom readability scrim (no colored tint) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#140c06]/55 via-transparent to-[#140c06]/88"
        />

        {/* Top Band: Hairline-divided cells (auto-fit index + full room for category) */}
        <div className="absolute top-0 inset-x-0 grid grid-cols-[auto_1fr] bg-[#140c06]/42 backdrop-blur-md border-b border-cream/20 text-cream">
          <div className="px-3.5 py-3 flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.12em] whitespace-nowrap">
            <StarOrnament size={8} variant="dark" />
            <span>{numberLabel}</span>
          </div>
          <div className="px-3.5 py-3 border-l border-cream/20 flex items-center justify-between gap-2 text-[11px] font-bold uppercase tracking-[0.1em] min-w-0">
            <span className="truncate text-cream/90">{destination.category}</span>
            <span className="tabular-nums-editorial shrink-0 text-terracotta-lit">
              {destination.rating.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Bottom Foot Band */}
        <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cream/85 mb-1.5 truncate">
            {destination.province} &bull; {destination.duration}
          </p>

          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0">
              <h3 className="font-editorial text-2xl sm:text-[28px] leading-[1.12] tracking-[-0.015em] text-cream line-clamp-2">
                {destination.name}
              </h3>
              <p className="mt-2 text-sm text-cream/85 line-clamp-2 leading-relaxed">
                {destination.tagline}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="w-11 h-11 rounded-full border border-cream/40 flex items-center justify-center shrink-0 transition-all duration-200 group-hover:bg-cream group-hover:text-ink group-hover:border-cream"
            >
              <ArrowRightLine className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
