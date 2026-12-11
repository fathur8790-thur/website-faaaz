import Link from "next/link";
import { ArrowRightLine, StarOrnament } from "@/components/EditorialPrimitives";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-5 pt-28 pb-16">
      <div className="max-w-md w-full text-center rounded-[24px] bg-cream/85 backdrop-blur-sm border border-hairline p-8 sm:p-10 shadow-[0_14px_40px_rgba(15,41,39,0.06)]">
        <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta">
          <StarOrnament size={10} variant="light" />
          <span>Error 404</span>
        </div>
        <h1 className="mt-3 font-editorial text-4xl text-ink leading-[1.1]">
          Halaman tidak ditemukan.
        </h1>
        <p className="mt-3 text-base text-muted leading-relaxed text-pretty-editorial">
          Maaf, rute halaman yang Anda tuju tidak tersedia atau telah berpindah.
          Mari kembali ke beranda untuk menjelajahi destinasi Nusantara.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href="/"
            className="btn-press inline-flex items-center justify-center gap-2 h-11 rounded-full bg-ink hover:bg-ink-strong text-cream font-semibold text-sm px-6 transition-colors focus-editorial"
          >
            <ArrowRightLine className="w-4 h-4 rotate-180" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/destinasi"
            className="btn-press inline-flex items-center justify-center gap-2 h-11 rounded-full border border-hairline bg-paper hover:bg-white text-ink font-semibold text-sm px-6 transition-colors focus-editorial"
          >
            <span>Lihat Destinasi</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
