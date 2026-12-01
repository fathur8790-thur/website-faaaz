export interface TourPackage {
  slug: string;
  number: string;
  name: string;
  badge: string;
  audience: string;
  minParticipants: string;
  durationRange: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  image: string;
}

export const TOUR_PACKAGES: TourPackage[] = [
  {
    slug: "open-trip",
    number: "01",
    name: "Open Trip",
    badge: "Hemat & Seru",
    audience: "Solo traveler, teman, pasangan",
    minParticipants: "Mulai 1 orang",
    durationRange: "1 – 4 Hari",
    shortDescription:
      "Gabung perjalanan seru dengan peserta lain ke destinasi favorit dengan biaya lebih hemat dan jadwal keberangkatan teratur.",
    description:
      "Pilihan paling praktis untuk Anda yang ingin liburan tanpa perlu mengumpulkan rombongan sendiri. Cukup daftar mulai dari 1 orang, nikmati fasilitas lengkap, dan temukan teman perjalanan baru dengan pendampingan tour leader Faaz Wisata.",
    highlights: [
      "Bisa daftar mulai 1 peserta tanpa ribet",
      "Harga lebih ekonomis dengan fasilitas lengkap",
      "Jadwal rapi & dipandu tour leader berpengalaman",
      "Dokumentasi foto perjalanan bersama",
    ],
    image: "/images/gallery/dieng-group.webp",
  },
  {
    slug: "private-trip",
    number: "02",
    name: "Private Trip",
    badge: "Bebas & Eksklusif",
    audience: "Keluarga, sahabat, rombongan kecil",
    minParticipants: "Mulai 2 – 15+ orang",
    durationRange: "Fleksibel (Custom)",
    shortDescription:
      "Perjalanan khusus untuk rombongan Anda sendiri tanpa digabung peserta lain. Bebas pilih tanggal, armada, dan tempo liburan.",
    description:
      "Nikmati kenyamanan maksimal bersama orang terdekat. Anda bebas menentukan tanggal keberangkatan, titik penjemputan, pilihan hotel, hingga spot kuliner dan wisata sesuai keinginan tanpa terburu-buru jadwal rombongan lain.",
    highlights: [
      "100% privat, tidak digabung dengan grup lain",
      "Tanggal keberangkatan & rute sepenuhnya fleksibel",
      "Pilihan kendaraan MPV, Hiace, hingga Medium Bus",
      "Bisa request hotel dan restoran favorit",
    ],
    image: "/images/gallery/private-beach.webp",
  },
  {
    slug: "corporate-trip",
    number: "03",
    name: "Corporate Trip",
    badge: "Favorit Perusahaan",
    audience: "Perusahaan, instansi, organisasi",
    minParticipants: "20 – 200+ peserta",
    durationRange: "2 – 5 Hari",
    shortDescription:
      "Solusi lengkap untuk employee gathering, outing kantor, rapat kerja (MICE), hingga reward trip yang terorganisir profesional.",
    description:
      "Dirancang khusus untuk kebutuhan perusahaan dan instansi pemerintah. Mulai dari transportasi bus pariwisata pariwisata terbaru, ballroom/meeting room, gala dinner, MC & hiburan, hingga spanduk dan dokumentasi profesional.",
    highlights: [
      "Manajemen acara rapi dengan crew & EO lapangan",
      "Dukungan Gala Dinner, panggung hiburan & MC",
      "Invoice resmi & penawaran anggaran transparan",
      "Spanduk rombongan + dokumentasi foto & video",
    ],
    image: "/images/gallery/bali-melasti.webp",
  },
  {
    slug: "study-tour",
    number: "04",
    name: "Study Tour",
    badge: "Edukasi & Aman",
    audience: "Sekolah (SD/SMP/SMA), kampus",
    minParticipants: "30 – 300+ siswa/mahasiswa",
    durationRange: "2 – 5 Hari",
    shortDescription:
      "Program kunjungan edukatif dan wisata sejarah bagi siswa maupun mahasiswa dengan prioritas keselamatan dan kenyamanan guru pendamping.",
    description:
      "Kami memadukan destinasi edukasi — seperti Candi Borobudur, Prambanan, Museum, Lawang Sewu, hingga Bali — dengan armada bus pariwisata laik jalan, konsumsi bergizi tepat waktu, dan koordinasi guru pendamping di setiap bus.",
    highlights: [
      "Armada bus pariwisata terawat & kru berpengalaman",
      "Rute wisata edukasi, budaya, dan kampus/industri",
      "Free pendamping/guru sesuai kesepakatan kuota",
      "P3K dasar, snack box, dan koordinasi keamanan grup",
    ],
    image: "/images/gallery/bali-bedugul.webp",
  },
  {
    slug: "religi-tour",
    number: "05",
    name: "Religi Tour",
    badge: "Khidmat & Nyaman",
    audience: "Majelis taklim, keluarga, komunitas",
    minParticipants: "15 – 100+ jamaah",
    durationRange: "1 – 4 Hari",
    shortDescription:
      "Perjalanan ziarah dan wisata religi ke situs bersejarah Nusantara dengan jadwal ramah lansia dan waktu ibadah yang terjaga.",
    description:
      "Kami memahami pentingnya ketenangan dan kenyamanan dalam perjalanan wisata religi. Jadwal perjalanan disusun dengan tempo santai, memperhatikan akses ramah lansia, jadwal sholat tepat waktu, serta menu makanan halal yang terjamin.",
    highlights: [
      "Rute ziarah Wali Songo, Masjid Agung & situs bersejarah",
      "Jadwal perjalanan santai dan ramah peserta lansia",
      "Waktu ibadah terjaga di sepanjang rute perjalanan",
      "Bus nyaman AC dingin dengan fasilitas lengkap",
    ],
    image: "/images/packages/religi.webp",
  },
  {
    slug: "family-gathering",
    number: "06",
    name: "Family Gathering",
    badge: "Hangat & Seru",
    audience: "Keluarga besar, arisan, reuni",
    minParticipants: "10 – 100+ orang",
    durationRange: "2 – 4 Hari",
    shortDescription:
      "Pererat kebersamaan keluarga besar atau reuni dengan pilihan villa/resort nyaman, games ringan, dan destinasi ramah anak hingga orang tua.",
    description:
      "Momen berkumpul keluarga besar jadi jauh lebih berkesan tanpa ada anggota keluarga yang kelelahan mengurus teknis acara. Tim Faaz Wisata menyiapkan akomodasi berkapasitas besar, sesi fun games santai, makan bersama, hingga foto keluarga.",
    highlights: [
      "Destinasi ramah anak-anak hingga orang tua",
      "Opsi villa bersama atau hotel berdekatan",
      "Opsional fun games kebersamaan & BBQ malam",
      "Dokumentasi lengkap momen hangat keluarga",
    ],
    image: "/images/gallery/family-beach.webp",
  },
  {
    slug: "outbond",
    number: "07",
    name: "Outbond",
    badge: "Team Building",
    audience: "Tim kerja, komunitas, pelajar",
    minParticipants: "20 – 150+ peserta",
    durationRange: "1 – 3 Hari",
    shortDescription:
      "Kegiatan luar ruang penuh energi untuk membangun kekompakan tim, komunikasi, dan penyegaran pikiran di alam terbuka.",
    description:
      "Gabungkan rekreasi wisata dengan program team building seperti fun games, ice breaking, rafting, offroad Jeep Bromo/Merapi, hingga camping ceria di kawasan pegunungan Lembang, Bromo, Dieng, atau Pangandaran.",
    highlights: [
      "Fasilitator & game master energik berpengalaman",
      "Pilihan aktivitas: Rafting, Jeep Offroad, Paintball, Fun Games",
      "Peralatan aktivitas berstandar keselamatan",
      "Tersedia paket 1 hari maupun menginap",
    ],
    image: "/images/packages/outbond.webp",
  },
  {
    slug: "honeymoon",
    number: "08",
    name: "Honeymoon",
    badge: "Romantis & Privat",
    audience: "Pasangan pengantin baru",
    minParticipants: "2 orang (Private Couple)",
    durationRange: "3 – 5 Hari",
    shortDescription:
      "Momen bulan madu romantis nan privat di Bali, Yogyakarta, atau Bandung lengkap dengan resort pilihan dan makan malam spesial.",
    description:
      "Rayakan awal perjalanan hidup bersama pasangan dengan liburan bulan madu yang tenang dan terkurasi. Mulai dari antar-jemput privat, dekorasi kamar romantis, romantic candle light dinner, hingga itinerary santai penuh privasi.",
    highlights: [
      "Transportasi privat dengan driver ramah & profesional",
      "Pilihan resort / villa estetik dengan dekorasi honeymoon",
      "Romantic sunset dinner di Bali / destinasi pilihan",
      "Itinerary santai sesuai preferensi pasangan",
    ],
    image: "/images/destinations/bali.webp",
  },
];
