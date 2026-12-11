import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/site";
import {
  ArrowRightLine,
  ArrowUpRightLine,
  SectionHead,
  StarOrnament,
} from "@/components/EditorialPrimitives";

export const metadata: Metadata = {
  title: "Kebijakan Privasi",
  description:
    "Penjelasan transparan mengenai cara Faaz Wisata mengumpulkan, menggunakan, dan menjaga data pengunjung pada formulir konsultasi, perencanaan trip, serta analitik situs.",
};

const POLICY_SECTIONS = [
  {
    number: "01",
    tag: "Data Formulir",
    title: "Informasi yang Anda kirimkan",
    points: [
      "Pada halaman Rencanakan Trip (/daftar): Nama lengkap, nomor WhatsApp, alamat email (opsional), jenis paket, destinasi tujuan, estimasi jumlah peserta, rencana tanggal keberangkatan/kepulangan, serta catatan khusus.",
      "Pada halaman Kontak (/kontak): Nama lengkap, alamat email, topik pesan, dan isi pertanyaan, kritik, atau saran yang Anda tuliskan.",
      "Pengisian data bersifat sukarela saat Anda menghubungi kami atau meminta rekomendasi itinerary.",
    ],
  },
  {
    number: "02",
    tag: "Tujuan Penggunaan",
    title: "Untuk apa data tersebut digunakan",
    points: [
      "Menyusun rekomendasi itinerary, estimasi biaya, dan ketersediaan armada atau akomodasi sesuai rencana perjalanan Anda.",
      "Menjawab pertanyaan, menindaklanjuti kritik dan saran, serta menghubungi Anda kembali melalui WhatsApp atau email resmi Faaz Wisata.",
      "Kami tidak pernah menjual, menyewakan, atau membagikan data pribadi Anda kepada pihak ketiga untuk kepentingan iklan atau spam.",
    ],
  },
  {
    number: "03",
    tag: "Saluran Komunikasi",
    title: "Pengiriman ke Email & WhatsApp",
    points: [
      "Data formulir diteruskan ke kotak masuk email resmi tim Faaz Wisata untuk ditindaklanjuti oleh konsultan perjalanan kami.",
      "Jika Anda memilih melanjutkan lewat tombol WhatsApp, pesan ringkasan rencana perjalanan akan terbuka langsung di aplikasi WhatsApp perangkat Anda dan tunduk pada kebijakan privasi WhatsApp.",
      "Halaman ini tidak meminta data sensitif seperti kata sandi, nomor kartu kredit, atau dokumen identitas (KTP/paspor) secara langsung di formulir publik.",
    ],
  },
  {
    number: "04",
    tag: "Analitik Tanpa Cookie",
    title: "Pengukuran kunjungan situs",
    points: [
      "Situs ini menggunakan Vercel Web Analytics yang bersifat privacy-friendly dan tidak menyimpan cookie pelacak lintas situs di browser Anda.",
      "Data yang dicatat hanya berupa statistik agregat anonim, seperti halaman yang paling sering dikunjungi, jenis perangkat, dan wilayah umum, untuk membantu kami meningkatkan kualitas informasi destinasi.",
    ],
  },
  {
    number: "05",
    tag: "Hak Pengunjung",
    title: "Pembaruan atau penghapusan data",
    points: [
      "Anda berhak meminta pembaruan atau penghapusan riwayat pesan maupun data konsultasi yang pernah dikirimkan melalui situs ini kapan saja.",
      "Silakan hubungi tim kami melalui email resmi atau WhatsApp Admin dengan mencantumkan nama dan kontak yang sebelumnya Anda kirimkan.",
    ],
  },
];

export default function PrivasiPage() {
  const waUrl = buildWhatsAppUrl(
    "Halo Faaz Wisata, saya ingin bertanya mengenai kebijakan privasi atau data formulir saya."
  );

  return (
    <div className="pt-28 pb-20 sm:pt-32 sm:pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHead
          as="h1"
          number="01"
          label="Kebijakan Privasi"
          title="Privasi data Anda kami jaga dengan transparan."
          description={`Ringkasan ini menjelaskan bagaimana ${SITE_CONFIG.legalName} menangani data yang Anda kirimkan saat berkonsultasi atau merencanakan perjalanan bersama kami.`}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Policy Cards */}
          <div className="lg:col-span-8 space-y-5">
            {POLICY_SECTIONS.map((section) => (
              <article
                key={section.number}
                className="rounded-[24px] bg-cream/84 backdrop-blur-sm border border-hairline p-6 sm:p-8 shadow-[0_12px_36px_rgba(15,41,39,0.04)]"
              >
                <div className="flex items-center justify-between gap-3 text-[11px] font-bold uppercase tracking-[0.14em] mb-4">
                  <span className="inline-flex items-center gap-2 text-terracotta">
                    <StarOrnament size={9} variant="light" />
                    <span>{section.tag}</span>
                  </span>
                  <span className="text-muted tabular-nums-editorial">
                    {section.number}
                  </span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl text-ink leading-[1.12]">
                  {section.title}
                </h2>

                <ul className="mt-4 space-y-3 text-base text-muted leading-relaxed prose-editorial">
                  {section.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 w-1.5 h-1.5 rounded-full bg-terracotta shrink-0"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Right Summary Card */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="surface-gradient-night rounded-[24px] text-cream p-6 sm:p-8 border border-hairline-dark overflow-hidden shadow-[0_18px_48px_rgba(15,28,26,0.14)]">
              <div className="relative z-10">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-terracotta-lit">
                  Ringkasan Cepat
                </p>
                <h2 className="mt-1.5 font-editorial text-2xl sm:text-3xl text-cream">
                  Komitmen {SITE_CONFIG.name}
                </h2>
                <p className="mt-3 text-[15px] text-night-muted leading-relaxed text-pretty-editorial">
                  Data kontak hanya dipakai untuk menanggapi permintaan
                  perjalanan Anda, bukan untuk iklan pihak ketiga. Situs ini
                  juga bebas cookie pelacak.
                </p>

                <dl className="mt-6 divide-y divide-hairline-dark text-sm">
                  <div className="py-3.5">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-night-muted">
                      Pengelola Situs
                    </dt>
                    <dd className="mt-1 font-medium text-cream">
                      {SITE_CONFIG.legalName}
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-night-muted">
                      Email Privasi &amp; Layanan
                    </dt>
                    <dd className="mt-1">
                      <a
                        href={`mailto:${SITE_CONFIG.email}`}
                        className="font-medium text-cream underline decoration-cream/35 underline-offset-4 hover:text-terracotta-lit hover:decoration-terracotta-lit transition-colors break-all focus-editorial"
                      >
                        {SITE_CONFIG.email}
                      </a>
                    </dd>
                  </div>
                  <div className="py-3.5">
                    <dt className="text-[11px] uppercase tracking-[0.14em] text-night-muted">
                      WhatsApp Resmi
                    </dt>
                    <dd className="mt-1 font-medium text-cream">
                      {SITE_CONFIG.whatsappDisplay}
                    </dd>
                  </div>
                </dl>

                <div className="mt-6 flex flex-col gap-3">
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-press w-full inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-cream hover:bg-white text-ink text-sm font-semibold transition-colors focus-editorial"
                  >
                    <span>Hubungi via WhatsApp</span>
                    <ArrowUpRightLine className="w-4 h-4" />
                  </a>
                  <Link
                    href="/kontak"
                    className="btn-press w-full inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-cream/10 hover:bg-cream/18 text-cream text-sm font-semibold border border-hairline-dark transition-colors focus-editorial"
                  >
                    <span>Buka Halaman Kontak</span>
                    <ArrowRightLine className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
