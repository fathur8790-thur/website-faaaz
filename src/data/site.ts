export const SITE_CONFIG = {
  name: "Faaz Wisata",
  legalName: "Faaz Tour & Travel",
  tagline: "Rencanakan Perjalanan Nusantara Anda Bersama Kami",
  description:
    "Faaz Tour & Travel adalah penyedia layanan perjalanan wisata di Indonesia yang menghadirkan paket Open Trip, Private Trip, Corporate Trip, Study Tour, hingga Honeymoon dengan layanan transportasi, akomodasi, konsumsi, dan pemandu berpengalaman.",
  url: "https://faaz-wisata.vercel.app",
  whatsappNumber: "6285159909203",
  whatsappDisplay: "+62 851-5990-9203",
  email: "faaztour.travel23@gmail.com",
  instagramUrl: "https://www.instagram.com/faazwisata_",
  instagramHandle: "@faazwisata_",
  tiktokUrl: "https://www.tiktok.com/@412ghie",
  tiktokHandle: "@faazwisata",
  operatingHours: "Senin – Minggu, 08.00 – 21.00 WIB",
  baseLocation: "Jawa & Bali, Indonesia",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: "Beranda", href: "/" },
  { label: "Destinasi", href: "/destinasi" },
  { label: "Paket Tour", href: "/paket" },
  { label: "Tentang Kami", href: "/tentang" },
  { label: "Kontak", href: "/kontak" },
];

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: "plane" | "utensils" | "bus" | "hotel";
}

export const SERVICES: ServiceItem[] = [
  {
    id: "transportasi",
    title: "Transportasi & Tiket",
    subtitle: "Keberangkatan & Penjemputan",
    description:
      "Dukungan bus pariwisata, Hiace, shuttle penjemputan, hingga pengaturan tiket perjalanan agar mobilitas rombongan tetap lancar dan tepat waktu.",
    icon: "bus",
  },
  {
    id: "kuliner",
    title: "Kuliner & Katering",
    subtitle: "Menu Lokal & Higienis",
    description:
      "Rekomendasi restoran pilihan dan katering terjadwal dengan cita rasa khas daerah, menyesuaikan preferensi halal maupun kebutuhan rombongan.",
    icon: "utensils",
  },
  {
    id: "akomodasi",
    title: "Hotel & Akomodasi",
    subtitle: "Check-in & Check-out Mudah",
    description:
      "Kerja sama dengan hotel, resort, hingga villa nyaman dekat objek wisata utama — proses check-in rombongan sudah kami urus sebelum Anda tiba.",
    icon: "hotel",
  },
  {
    id: "tiket-pesawat",
    title: "Koordinasi Perjalanan",
    subtitle: "Penerbangan & Tour Leader",
    description:
      "Didampingi tour leader berpengalaman dan dukungan koordinasi kedatangan/kepulangan dari bandara maupun stasiun hingga kembali pulang.",
    icon: "plane",
  },
];

export interface StatItem {
  value: string;
  label: string;
}

export const STATS: StatItem[] = [
  { value: "12+", label: "Destinasi Favorit Nusantara" },
  { value: "8", label: "Kategori Paket Tour Fleksibel" },
  { value: "100%", label: "Itinerary Bisa Disesuaikan" },
  { value: "24/7", label: "Konsultasi Cepat via WhatsApp" },
];

export interface BookingStep {
  number: string;
  title: string;
  description: string;
}

export const BOOKING_STEPS: BookingStep[] = [
  {
    number: "01",
    title: "Pilih Destinasi & Paket",
    description:
      "Eksplorasi 12 destinasi pilihan dan 8 tipe paket wisata yang paling sesuai dengan gaya liburan atau kebutuhan rombongan Anda.",
  },
  {
    number: "02",
    title: "Konsultasi & Custom Itinerary",
    description:
      "Sampaikan rencana tanggal, jumlah peserta, dan budget melalui form rencana trip atau WhatsApp. Tim kami siapkan penawaran transparan.",
  },
  {
    number: "03",
    title: "Berangkat Tanpa Repot",
    description:
      "Semua armada, akomodasi, tiket masuk, konsumsi, dan dokumentasi kami tangani — Anda cukup menikmati setiap momen perjalanan.",
  },
];

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  trip: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Rina Wulandari",
    role: "Koordinator Gathering Kantor",
    trip: "Corporate Trip Bali 4H3M",
    quote:
      "Perjalanan rombongan kami ke Pantai Melasti dan Bedugul berjalan sangat rapi. Bus bersih, jadwal tepat waktu, dan tour leadernya sabar banget mendampingi semua peserta.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Hendri Pratama",
    role: "Peserta Open Trip",
    trip: "Explore Dataran Tinggi Dieng",
    quote:
      "Ikut trip Dieng bareng Faaz Wisata beneran seru dan tidak ribet. Sunrise-nya dapat, kunjungan ke Candi Arjuna nyaman, makanannya juga enak-enak.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Keluarga Bpk. Santoso",
    role: "Family Gathering",
    trip: "Private Trip Yogyakarta & Magelang",
    quote:
      "Bawa orang tua dan anak-anak tapi tetap terasa santai karena itinerary-nya bisa diatur sesuai tempo keluarga. Terima kasih tim Faaz Wisata!",
    rating: 5,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "Apakah itinerary dan destinasi bisa disesuaikan (custom)?",
    answer:
      "Tentu saja. Untuk Private Trip, Corporate Trip, Study Tour, Family Gathering, hingga Honeymoon, seluruh rute, durasi, pilihan hotel, dan jenis armada dapat disesuaikan dengan kebutuhan serta anggaran Anda.",
  },
  {
    question: "Berapa minimal peserta untuk memesan paket wisata?",
    answer:
      "Untuk Open Trip dan Honeymoon Anda bisa mendaftar mulai dari 1–2 orang. Sementara untuk Private Trip, Study Tour, atau Corporate Gathering dapat dimulai dari rombongan kecil (4–6 orang) hingga bus besar (50+ peserta).",
  },
  {
    question: "Fasilitas apa saja yang umumnya sudah termasuk dalam paket?",
    answer:
      "Umumnya paket sudah mencakup transportasi AC selama tour, akomodasi hotel/penginapan, tiket masuk objek wisata sesuai jadwal, makan sesuai program, air mineral, tour leader/guide lokal, serta dokumentasi foto kegiatan.",
  },
  {
    question: "Bagaimana cara konsultasi harga dan pemesanan?",
    answer:
      "Anda cukup mengisi halaman Rencanakan Trip atau klik tombol WhatsApp. Tim Faaz Wisata akan merespons dengan estimasi biaya transparan dan rincian itinerary tanpa biaya konsultasi.",
  },
];
