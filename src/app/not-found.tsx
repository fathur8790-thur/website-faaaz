import Link from "next/link";
import { Compass, ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 pt-28 pb-16">
      <div className="max-w-md w-full text-center">
        <div className="w-16 h-16 rounded-2xl bg-brand-50 text-brand-700 flex items-center justify-center mx-auto mb-6">
          <Compass className="w-8 h-8" />
        </div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold-600">
          Error 404
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold text-brand-900">
          Halaman Tidak Ditemukan
        </h1>
        <p className="mt-3 text-sm sm:text-base text-muted leading-relaxed">
          Maaf, rute halaman yang Anda tuju tidak tersedia atau telah berpindah.
          Mari kembali ke beranda untuk menjelajahi destinasi Nusantara.
        </p>
        <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-700 hover:bg-brand-800 text-white font-bold text-sm px-7 py-3.5 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </Link>
          <Link
            href="/destinasi"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-brand-900/15 hover:bg-brand-50 text-brand-800 font-bold text-sm px-7 py-3.5 transition-colors"
          >
            <span>Lihat Destinasi</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
