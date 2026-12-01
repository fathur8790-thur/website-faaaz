"use client";

import { buildWhatsAppUrl } from "@/data/site";

export default function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    "Halo Faaz Wisata! Saya tertarik untuk konsultasi paket wisata."
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Konsultasi Cepat via WhatsApp"
      className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-3 shadow-[0_10px_30px_rgba(5,150,105,0.35)] transition-all duration-300 hover:scale-105"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-50" />
        <svg className="relative w-5 h-5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.77.46 3.49 1.34 5.01L2 22l5.13-1.34A9.96 9.96 0 0 0 12.03 22C17.55 22 22 17.52 22 12S17.55 2 12.03 2zm5.82 14.12c-.24.68-1.41 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.14-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99 0-1.42.75-2.12 1.01-2.41.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.25 1.63 2.02 1.12.99 2.06 1.3 2.35 1.44.29.15.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.15.49.22.56.34.07.12.07.7-.17 1.38z" />
        </svg>
      </span>
      <span className="hidden sm:inline text-sm font-semibold pr-1">
        Chat WhatsApp
      </span>
    </a>
  );
}
