import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  Star,
  Clock,
  Calendar,
  CheckCircle2,
  Compass,
  MessageCircle,
  ArrowUpRight,
} from "lucide-react";
import { DESTINATIONS, getDestinationBySlug } from "@/data/destinations";
import { buildWhatsAppUrl } from "@/data/site";
import DestinationCard from "@/components/DestinationCard";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return DESTINATIONS.map((dest) => ({ slug: dest.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    return { title: "Destinasi Tidak Ditemukan" };
  }

  return {
    title: `Wisata ${destination.name}, ${destination.province}`,
    description: destination.shortDescription,
    openGraph: {
      title: `Wisata ${destination.name} — Faaz Wisata`,
      description: destination.shortDescription,
      images: [{ url: destination.image, alt: destination.name }],
    },
  };
}

export default async function DestinationDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const destination = getDestinationBySlug(slug);

  if (!destination) {
    notFound();
  }

  const related = DESTINATIONS.filter((d) => d.slug !== destination.slug)
    .sort((a, b) =>
      a.region === destination.region && b.region !== destination.region
        ? -1
        : 1
    )
    .slice(0, 4);

  const waUrl = buildWhatsAppUrl(
    `Halo Faaz Wisata! Saya tertarik merencanakan perjalanan wisata ke *${destination.name} (${destination.province})*. Boleh dibantu rekomendasi itinerary dan harganya?`
  );

  return (
    <div className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Breadcrumb */}
        <div className="mb-6">
          <Link
            href="/destinasi"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-700 hover:text-brand-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Semua Destinasi</span>
          </Link>
        </div>

        {/* Hero Banner */}
        <div className="relative rounded-[2rem] overflow-hidden bg-brand-900 min-h-[340px] sm:min-h-[440px] flex items-end shadow-xl shadow-brand-900/10">
          <Image
            src={destination.image}
            alt={`Destinasi wisata ${destination.name}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-900/95 via-brand-900/40 to-black/15" />

          <div className="relative z-10 w-full p-6 sm:p-10 lg:p-12 text-white">
            <div className="flex flex-wrap items-center gap-2.5 mb-3">
              <span className="inline-flex items-center rounded-full bg-gold-500 px-3.5 py-1 text-xs font-bold text-white">
                {destination.category}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-semibold">
                <Star className="w-3.5 h-3.5 fill-gold-400 text-gold-400" />
                {destination.rating.toFixed(1)} / 5.0
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 backdrop-blur-md px-3 py-1 text-xs font-semibold">
                <MapPin className="w-3.5 h-3.5 text-gold-400" />
                {destination.province}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              {destination.name}
            </h1>
            <p className="mt-2.5 text-base sm:text-lg text-white/85 max-w-2xl">
              {destination.tagline}
            </p>
          </div>
        </div>

        {/* Main Content + Sticky Sidebar */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Content */}
          <div className="lg:col-span-8 space-y-8">
            {/* Quick Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-white border border-brand-900/8 p-5">
                <Clock className="w-5 h-5 text-gold-500 mb-2" />
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Rekomendasi Durasi
                </p>
                <p className="mt-1 text-base font-bold text-brand-900">
                  {destination.duration}
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-brand-900/8 p-5">
                <Calendar className="w-5 h-5 text-gold-500 mb-2" />
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Waktu Terbaik
                </p>
                <p className="mt-1 text-base font-bold text-brand-900">
                  {destination.bestTime}
                </p>
              </div>
              <div className="rounded-2xl bg-white border border-brand-900/8 p-5">
                <Compass className="w-5 h-5 text-gold-500 mb-2" />
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Wilayah
                </p>
                <p className="mt-1 text-base font-bold text-brand-900">
                  {destination.region}
                </p>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-3xl bg-white border border-brand-900/8 p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-brand-900 mb-4">
                Tentang Wisata {destination.name}
              </h2>
              <p className="text-base text-muted leading-relaxed">
                {destination.description}
              </p>
            </div>

            {/* Highlights */}
            <div className="rounded-3xl bg-white border border-brand-900/8 p-6 sm:p-8">
              <h2 className="text-2xl font-extrabold text-brand-900 mb-5">
                Daya Tarik &amp; Spot Unggulan
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {destination.highlights.map((spot) => (
                  <li
                    key={spot}
                    className="flex items-start gap-3 rounded-2xl bg-surface p-4 border border-brand-900/6"
                  >
                    <CheckCircle2 className="w-5 h-5 text-brand-600 shrink-0 mt-0.5" />
                    <span className="text-sm font-semibold text-ink">
                      {spot}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sticky CTA Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="rounded-3xl bg-white border border-brand-900/10 p-6 sm:p-7 shadow-[0_18px_50px_rgba(14,77,74,0.08)]">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-gold-600 mb-1">
                Custom &amp; Siap Berangkat
              </span>
              <h3 className="text-xl font-extrabold text-brand-900">
                Rencanakan Trip ke {destination.name}
              </h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">
                Tersedia pilihan keberangkatan untuk Open Trip, Private Trip,
                Study Tour, hingga rombongan perusahaan dengan itinerary yang
                bisa disesuaikan.
              </p>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-800 mb-2.5">
                  Cocok untuk Paket:
                </p>
                <div className="flex flex-wrap gap-2">
                  {destination.recommendedPackages.map((pkgName) => (
                    <span
                      key={pkgName}
                      className="rounded-full bg-brand-50 text-brand-800 px-3 py-1 text-xs font-semibold"
                    >
                      {pkgName}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-brand-900/8 flex flex-col gap-3">
                <Link
                  href={`/daftar?destinasi=${destination.slug}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm px-6 py-3.5 shadow-md shadow-brand-900/15 transition-all"
                >
                  <span>Buat Rencana Trip Ini</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 font-bold text-sm px-6 py-3.5 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Tanya Harga via WhatsApp</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Destinations */}
        <section className="mt-20 pt-14 border-t border-brand-900/10">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
                Eksplorasi Lainnya
              </p>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold text-brand-900">
                Destinasi Menarik Lainnya
              </h2>
            </div>
            <Link
              href="/destinasi"
              className="text-sm font-bold text-brand-700 hover:text-brand-900"
            >
              Lihat Semua &rarr;
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((item) => (
              <DestinationCard key={item.slug} destination={item} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
