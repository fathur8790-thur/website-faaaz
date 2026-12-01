import Link from "next/link";
import Image from "next/image";
import { MapPin, Star, Clock, ArrowUpRight } from "lucide-react";
import type { Destination } from "@/data/destinations";

interface DestinationCardProps {
  destination: Destination;
  priority?: boolean;
}

export default function DestinationCard({
  destination,
  priority = false,
}: DestinationCardProps) {
  return (
    <Link
      href={`/destinasi/${destination.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-white border border-brand-900/8 shadow-[0_8px_30px_rgba(14,77,74,0.05)] hover:shadow-[0_20px_48px_rgba(14,77,74,0.14)] transition-all duration-300 hover:-translate-y-1.5"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-brand-100">
        <Image
          src={destination.image}
          alt={`Wisata ${destination.name}, ${destination.province}`}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Subtle gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 via-brand-900/20 to-black/15" />

        {/* Top badges */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-md px-3 py-1 text-[11px] font-bold text-brand-800 shadow-sm">
            {destination.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-black/45 backdrop-blur-md px-2.5 py-1 text-xs font-semibold text-white">
            <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
            {destination.rating.toFixed(1)}
          </span>
        </div>

        {/* Bottom text overlay */}
        <div className="absolute bottom-0 inset-x-0 p-5 text-white">
          <div className="flex items-center gap-1.5 text-xs font-medium text-brand-100/95 mb-1">
            <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span className="truncate">{destination.province}</span>
          </div>

          <div className="flex items-end justify-between gap-3">
            <h3 className="text-xl font-extrabold tracking-tight leading-snug">
              {destination.name}
            </h3>
            <span className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0 transition-all duration-300 group-hover:bg-gold-500 group-hover:border-gold-500">
              <ArrowUpRight className="w-4 h-4 text-white transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>

          <p className="mt-2 text-xs text-white/80 line-clamp-2 leading-relaxed">
            {destination.tagline}
          </p>

          <div className="mt-3 pt-3 border-t border-white/15 flex items-center justify-between text-[11px] font-medium text-brand-100/90">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-gold-400" />
              Rekomendasi {destination.duration}
            </span>
            <span className="text-gold-400 font-semibold group-hover:underline">
              Lihat Detail
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
