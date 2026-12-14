import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { DESTINATIONS, getDestinationBySlug } from "@/data/destinations";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import DestinationCard from "@/components/DestinationCard";
import JsonLd from "@/components/JsonLd";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  CheckLine,
  StarOrnament,
} from "@/components/EditorialPrimitives";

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
      title: `Wisata ${destination.name} | Faaz Wisata`,
      description: destination.shortDescription,
      images: [{ url: destination.image, alt: destination.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: `Wisata ${destination.name} | Faaz Wisata`,
      description: destination.shortDescription,
      images: [destination.image],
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

  const siteOrigin = process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : SITE_CONFIG.url;

  const destinationSchema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: destination.name,
    description: destination.description,
    url: `${siteOrigin}/destinasi/${destination.slug}`,
    image: `${siteOrigin}${destination.image}`,
    touristType: destination.recommendedPackages,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: destination.province,
    },
    includesAttraction: destination.highlights.map((spot) => ({
      "@type": "TouristAttraction",
      name: spot,
    })),
  };

  return (
    <div className="pt-24 pb-20 sm:pt-28 sm:pb-24">
      <JsonLd data={destinationSchema} />
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Back link */}
        <div className="py-4">
          <Link
            href="/destinasi"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-terracotta transition-colors focus-editorial"
          >
            <ArrowRightLine className="w-4 h-4 rotate-180 transition-transform group-hover:-translate-x-1" />
            <span>Kembali ke semua destinasi</span>
          </Link>
        </div>

        {/* Editorial Hero Frame + Fact Band */}
        <div className="mt-2 relative rounded-[16px] overflow-hidden bg-night-card min-h-[360px] sm:min-h-[480px] flex flex-col justify-end shadow-[0_18px_50px_rgba(15,41,39,0.14)]">
          <Image
            src={destination.image}
            alt={`Destinasi wisata ${destination.name}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-[#140c06]/35 via-transparent to-[#140c06]/90"
          />

          <div className="relative z-10 p-6 sm:p-10 text-cream">
            <div className="inline-flex items-center gap-2 rounded-full bg-cream/15 backdrop-blur-md border border-cream/35 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] mb-3">
              <StarOrnament size={8} variant="dark" />
              <span>{destination.category}</span>
            </div>
            <h1 className="font-editorial text-4xl sm:text-6xl leading-[1.06] tracking-[-0.02em]">
              {destination.name}
            </h1>
            <p className="mt-2.5 text-base sm:text-lg text-cream/85 max-w-[46ch] text-pretty-editorial">
              {destination.tagline}
            </p>
          </div>

          {/* Fact Row at foot of Hero */}
          <div className="relative z-10 grid grid-cols-2 lg:grid-cols-4 bg-[#140c06]/45 backdrop-blur-md border-t border-cream/20 text-cream">
            <div className="min-w-0 p-4 sm:px-6 border-b lg:border-b-0 border-cream/20">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70">
                Provinsi
              </p>
              <p className="mt-1 text-base sm:text-xl font-bold leading-snug break-words">
                {destination.province}
              </p>
            </div>
            <div className="min-w-0 p-4 sm:px-6 border-l border-b lg:border-b-0 border-cream/20">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70">
                Durasi Ideal
              </p>
              <p className="mt-1 text-base sm:text-xl font-bold leading-snug tabular-nums-editorial">
                {destination.duration}
              </p>
            </div>
            <div className="min-w-0 p-4 sm:px-6 lg:border-l border-cream/20">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70">
                Waktu Terbaik
              </p>
              <p className="mt-1 text-base sm:text-xl font-bold leading-snug break-words">
                {destination.bestTime}
              </p>
            </div>
            <div className="min-w-0 p-4 sm:px-6 border-l border-cream/20">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-cream/70">
                Penilaian
              </p>
              <p className="mt-1 text-base sm:text-xl font-bold leading-snug text-terracotta-lit tabular-nums-editorial">
                {destination.rating.toFixed(1)} / 5.0
              </p>
            </div>
          </div>
        </div>

        {/* Main Content + Sticky Cream Panel */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-8">
            <div className="rounded-[24px] bg-cream/82 backdrop-blur-sm border border-hairline p-6 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-2">
                Gambaran Destinasi
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl text-ink leading-[1.1]">
                Tentang {destination.name}.
              </h2>
              <p className="mt-4 text-base text-muted leading-relaxed prose-editorial">
                {destination.description}
              </p>
            </div>

            <div className="rounded-[24px] bg-cream/82 backdrop-blur-sm border border-hairline p-6 sm:p-8">
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta mb-3">
                Daya Tarik Utama
              </p>
              <ul className="divide-y divide-hairline">
                {destination.highlights.map((spot) => (
                  <li
                    key={spot}
                    className="py-3.5 first:pt-1 last:pb-1 flex items-center gap-3 text-base font-medium text-ink"
                  >
                    <CheckLine className="w-4 h-4 text-terracotta shrink-0" />
                    <span>{spot}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Sticky Cream Panel */}
          <aside className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="rounded-[24px] bg-cream/90 backdrop-blur-md border border-hairline p-6 sm:p-8 shadow-[0_14px_40px_rgba(15,41,39,0.06)]">
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-hairline">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
                    Custom &amp; Siap Berangkat
                  </p>
                  <h3 className="mt-1 font-editorial text-2xl sm:text-3xl text-ink">
                    Rencanakan ke {destination.name}
                  </h3>
                </div>
                <span className="font-editorial text-2xl text-ink tabular-nums-editorial">
                  {destination.duration}
                </span>
              </div>

              <p className="mt-5 text-base text-muted leading-relaxed text-pretty-editorial">
                Tersedia untuk Open Trip, Private Trip, Study Tour, maupun
                rombongan kantor dengan pilihan armada dan hotel fleksibel.
              </p>

              <div className="mt-6">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-muted mb-2.5">
                  Rekomendasi Format Paket
                </p>
                <div className="flex flex-wrap gap-2">
                  {destination.recommendedPackages.map((pkgName) => (
                    <span
                      key={pkgName}
                      className="rounded-full border border-hairline bg-paper px-3.5 py-1.5 text-xs font-semibold text-ink"
                    >
                      {pkgName}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-7 pt-6 border-t border-hairline flex flex-col gap-3">
                <Link
                  href={`/daftar?destinasi=${destination.slug}`}
                  className="btn-press w-full inline-flex items-center justify-center gap-2 h-11 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-[15px] px-6 transition-colors focus-editorial"
                >
                  <span>Buat Rencana Trip Ini</span>
                  <ArrowRightLine className="w-4 h-4" />
                </Link>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press w-full inline-flex items-center justify-center gap-2 h-11 rounded-full border border-hairline bg-paper hover:bg-white text-ink font-semibold text-[15px] px-6 transition-colors focus-editorial"
                >
                  <span>Tanya Harga via WhatsApp</span>
                  <ArrowUpRightLine className="w-4 h-4" />
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Destinations */}
        <section className="mt-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
                Eksplorasi Lainnya
              </p>
              <h2 className="mt-1.5 font-editorial text-3xl sm:text-4xl text-ink leading-[1.1]">
                Destinasi menarik lainnya.
              </h2>
            </div>
            <Link
              href="/destinasi"
              className="group inline-flex items-center gap-2 text-[15px] font-semibold text-ink pb-0.5 border-b border-ink/70 hover:border-ink self-start sm:self-auto"
            >
              <span>Semua destinasi</span>
              <ArrowRightLine className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="flex md:grid md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-5 px-5 md:mx-0 md:px-0">
            {related.map((item, idx) => (
              <div
                key={item.slug}
                className="w-[78vw] max-w-[300px] md:w-auto md:max-w-none shrink-0 snap-start"
              >
                <DestinationCard destination={item} index={idx} />
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
