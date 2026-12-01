export type DestinationRegion =
  | "Jawa Tengah & DIY"
  | "Jawa Timur"
  | "Jawa Barat & DKI"
  | "Bali";

export type DestinationCategory =
  | "Budaya & Sejarah"
  | "Alam & Gunung"
  | "Pantai & Bahari"
  | "Kota & Kuliner";

export interface Destination {
  slug: string;
  name: string;
  province: string;
  region: DestinationRegion;
  category: DestinationCategory;
  rating: number;
  duration: string;
  bestTime: string;
  tagline: string;
  shortDescription: string;
  description: string;
  highlights: string[];
  recommendedPackages: string[];
  image: string;
  featured?: boolean;
}

export const DESTINATION_REGIONS: Array<"Semua" | DestinationRegion> = [
  "Semua",
  "Jawa Tengah & DIY",
  "Jawa Timur",
  "Jawa Barat & DKI",
  "Bali",
];

export const DESTINATION_CATEGORIES: Array<"Semua" | DestinationCategory> = [
  "Semua",
  "Alam & Gunung",
  "Budaya & Sejarah",
  "Pantai & Bahari",
  "Kota & Kuliner",
];

export const DESTINATIONS: Destination[] = [
  {
    slug: "yogyakarta",
    name: "Yogyakarta",
    province: "Daerah Istimewa Yogyakarta",
    region: "Jawa Tengah & DIY",
    category: "Budaya & Sejarah",
    rating: 4.9,
    duration: "2–4 Hari",
    bestTime: "April – Oktober",
    tagline: "Harmoni warisan keraton, candi megah, dan kuliner autentik",
    shortDescription:
      "Gabungan memikat antara sejarah kerajaan, Candi Prambanan, Malioboro, pantai selatan, dan keramahan budaya Jawa.",
    description:
      "Yogyakarta adalah salah satu destinasi wisata paling memikat di Pulau Jawa. Kota istimewa ini menyajikan perpaduan harmonis antara landmark bersejarah, kekayaan seni tradisional, wisata alam perbukitan hingga pantai selatan, serta kuliner khas yang selalu dirindukan. Mulai dari kemegahan Candi Prambanan, kawasan Keraton, Tugu Jogja, hingga suasana hangat Malioboro menjadikan Yogyakarta pilihan ideal untuk study tour, liburan keluarga, maupun perjalanan rombongan.",
    highlights: [
      "Tugu Yogyakarta & Kawasan Malioboro",
      "Kompleks Candi Prambanan & Ratu Boko",
      "Keraton Yogyakarta & Taman Sari",
      "Wisata Jeep Lava Tour Merapi",
      "Pantai Gunungkidul & HeHa Sky View",
    ],
    recommendedPackages: ["Study Tour", "Family Gathering", "Private Trip", "Open Trip"],
    image: "/images/destinations/yogyakarta.webp",
    featured: true,
  },
  {
    slug: "bromo",
    name: "Gunung Bromo",
    province: "Jawa Timur",
    region: "Jawa Timur",
    category: "Alam & Gunung",
    rating: 5.0,
    duration: "1–3 Hari",
    bestTime: "Mei – Oktober",
    tagline: "Keajaiban matahari terbit di atas lautan pasir vulkanik",
    shortDescription:
      "Panorama fajar legendaris di Taman Nasional Bromo Tengger Semeru dengan lautan pasir, Bukit Teletubbies, dan latar Gunung Semeru.",
    description:
      "Gunung Bromo, bagian dari Taman Nasional Bromo Tengger Semeru di Jawa Timur, menghadirkan lanskap vulkanik spektakuler di ketinggian lebih dari 2.300 meter. Dikenal dengan momen matahari terbit yang magis dari Penanjakan, perjalanan menggunakan Jeep 4x4 melintasi Lautan Pasir Berbisik, Kawah Bromo, hingga hamparan hijau Savana Bukit Teletubbies memberikan pengalaman petualangan yang aman sekaligus tak terlupakan bagi semua kalangan.",
    highlights: [
      "Golden Sunrise Penanjakan / Bukit Kingkong",
      "Petualangan Jeep 4x4 Lautan Pasir",
      "Kawah Gunung Bromo & Pura Luhur Poten",
      "Pasir Berbisik & Savana Bukit Teletubbies",
    ],
    recommendedPackages: ["Open Trip", "Private Trip", "Corporate Trip", "Outbond"],
    image: "/images/destinations/bromo.webp",
    featured: true,
  },
  {
    slug: "bali",
    name: "Bali",
    province: "Bali",
    region: "Bali",
    category: "Pantai & Bahari",
    rating: 5.0,
    duration: "3–5 Hari",
    bestTime: "April – Oktober",
    tagline: "Pulau Dewata dengan pesona pantai, pura ikonik, dan budaya Ubud",
    shortDescription:
      "Perpaduan sempurna antara ketenangan Ubud, Pura Ulun Danu Bratan, pantai eksotis Melasti, dan ragam wisata budaya kelas dunia.",
    description:
      "Bali selalu menjadi primadona pariwisata Indonesia dengan keragaman daya tarik yang lengkap — mulai dari tebing dramatis Pantai Melasti, ketenangan sawah terasering dan desa seni Ubud, hingga kesejukan Danau Beratan dengan Pura Ulun Danu Bratan di Bedugul. Faaz Wisata siap merancang perjalanan Bali yang nyaman untuk rombongan kantor, study tour, liburan keluarga, hingga bulan madu eksklusif.",
    highlights: [
      "Pura Ulun Danu Bratan, Bedugul",
      "Pantai Melasti Ungasan & Tanah Lot",
      "Desa Budaya & Terasering Ubud",
      "Pantai Pandawa, Garuda Wisnu Kencana & Jimbaran Sunset",
    ],
    recommendedPackages: ["Corporate Trip", "Honeymoon", "Study Tour", "Family Gathering"],
    image: "/images/destinations/bali.webp",
    featured: true,
  },
  {
    slug: "magelang",
    name: "Magelang",
    province: "Jawa Tengah",
    region: "Jawa Tengah & DIY",
    category: "Budaya & Sejarah",
    rating: 4.9,
    duration: "1–3 Hari",
    bestTime: "April – Oktober",
    tagline: "Kemegahan Candi Borobudur dan pesona pedesaan kaki gunung",
    shortDescription:
      "Rumah bagi Candi Borobudur yang mendunia, dikelilingi keindahan alam perbukitan Menoreh, Nepal van Java, dan wisata VW Safari.",
    description:
      "Magelang di Jawa Tengah menawarkan kombinasi luar biasa antara warisan peradaban dunia dan ketenangan alam pegunungan. Dengan ikon utama Candi Borobudur yang megah, wisatawan juga dapat merasakan serunya menjelajahi desa wisata sekitar menggunakan VW Safari, menikmati udara sejuk lereng Gunung Sumbing, serta mencicipi kuliner khas Jawa Tengah yang menggugah selera.",
    highlights: [
      "Kompleks Candi Borobudur & Candi Mendut",
      "VW Safari Keliling Desa Wisata Borobudur",
      "Punthuk Setumbu & Gereja Ayam",
      "Nepal van Java, Kaliangkrik",
    ],
    recommendedPackages: ["Study Tour", "Religi Tour", "Private Trip", "Family Gathering"],
    image: "/images/destinations/magelang.webp",
    featured: true,
  },
  {
    slug: "banyuwangi",
    name: "Banyuwangi",
    province: "Jawa Timur",
    region: "Jawa Timur",
    category: "Alam & Gunung",
    rating: 4.9,
    duration: "2–4 Hari",
    bestTime: "Mei – Oktober",
    tagline: "Fenomena langka Api Biru Kawah Ijen dan surga ujung timur Jawa",
    shortDescription:
      "Keindahan danau kawah toska Kawah Ijen dengan fenomena Blue Fire, hutan magis De Djawatan, hingga Taman Nasional Baluran.",
    description:
      "Banyuwangi, permata di ujung timur Pulau Jawa, memukau para petualang lewat pesona Kawah Ijen yang terkenal di seluruh dunia. Pendakian dini hari menuju puncak menghadirkan panorama langka Api Biru (Blue Fire) disusul pemandangan danau kawah asam berwarna biru toska saat mentari pagi menyapa. Dilengkapi dengan eksotisme De Djawatan dan Pulau Merah, Banyuwangi menjadi destinasi alam kelas dunia.",
    highlights: [
      "Kawah Ijen & Fenomena Blue Fire",
      "Hutan Trembesi De Djawatan",
      "Taman Nasional Baluran (Little Africa)",
      "Pantai Pulau Merah & Pulau Tabuhan",
    ],
    recommendedPackages: ["Open Trip", "Private Trip", "Outbond"],
    image: "/images/destinations/banyuwangi.webp",
    featured: true,
  },
  {
    slug: "bandung",
    name: "Bandung",
    province: "Jawa Barat",
    region: "Jawa Barat & DKI",
    category: "Kota & Kuliner",
    rating: 4.8,
    duration: "2–3 Hari",
    bestTime: "Sepanjang Tahun",
    tagline: "Nostalgia Jalan Braga, kesejukan Lembang, dan surganya kuliner",
    shortDescription:
      "Kota kreatif dengan arsitektur kolonial klasik Jalan Braga, hutan pinus Lembang, Kawah Putih Ciwidey, dan kafe-kafe estetik.",
    description:
      "Bandung memadukan suasana kota kreatif yang hangat dengan udara sejuk dataran tinggi Parahyangan. Jalan Braga memancarkan pesona nostalgia melalui bangunan bergaya kolonial, galeri seni, dan kafe legendaris, sementara kawasan Lembang serta Ciwidey menawarkan wisata alam hutan pinus, perkebunan teh, hingga kawah vulkanik yang cocok untuk outbound dan family gathering.",
    highlights: [
      "Jalan Braga & Gedung Sate",
      "Kawah Putih & Ranca Upas Ciwidey",
      "Orchid Forest Cikole & Wisata Lembang",
      "Wisata Kuliner & Belanja Factory Outlet",
    ],
    recommendedPackages: ["Corporate Trip", "Outbond", "Family Gathering", "Honeymoon"],
    image: "/images/destinations/bandung.webp",
    featured: true,
  },
  {
    slug: "dieng",
    name: "Dataran Tinggi Dieng",
    province: "Jawa Tengah",
    region: "Jawa Tengah & DIY",
    category: "Alam & Gunung",
    rating: 4.9,
    duration: "2–3 Hari",
    bestTime: "Juni – September",
    tagline: "Negeri di atas awan dengan telaga warna dan udara sejuk pegunungan",
    shortDescription:
      "Panorama golden sunrise Bukit Sikunir, Telaga Warna yang memikat, Kawah Sikidang, serta kekayaan budaya dataran tinggi Jawa Tengah.",
    description:
      "Dataran Tinggi Dieng dikenal sebagai negeri di atas awan berkat ketinggiannya di atas 2.000 mdpl yang menyelimuti kawasan ini dengan kabut tipis dan hawa sejuk menyegarkan. Wisatawan dapat menyaksikan matahari terbit spektakuler dari Bukit Sikunir, menyusuri jembatan kayu di Kawah Sikidang, hingga menikmati gradasi air Telaga Warna dari Batu Ratapan Angin.",
    highlights: [
      "Golden Sunrise Bukit Sikunir",
      "Telaga Warna & Batu Ratapan Angin",
      "Kawah Sikidang",
      "Kuliner Khas Mie Ongklok & Carica",
    ],
    recommendedPackages: ["Open Trip", "Private Trip", "Family Gathering", "Study Tour"],
    image: "/images/destinations/dieng.webp",
    featured: true,
  },
  {
    slug: "pacitan",
    name: "Pacitan",
    province: "Jawa Timur",
    region: "Jawa Timur",
    category: "Pantai & Bahari",
    rating: 4.8,
    duration: "2–3 Hari",
    bestTime: "April – Oktober",
    tagline: "Pesona Pantai Klayar, tebing karst megah, dan kota seribu goa",
    shortDescription:
      "Hamparan pasir putih Pantai Klayar dengan fenomena Seruling Samudra, Sungai Maron yang jernih, hingga kemegahan Goa Gong.",
    description:
      "Pacitan di pesisir selatan Jawa Timur menawarkan surga tersembunyi berupa jajaran pantai berpasir putih, tebing karst artistik, serta goa stalaktit terindah di Asia Tenggara. Pantai Klayar menjadi ikon utama dengan batu karang menyerupai Sphinx dan semburan air laut alami Seruling Samudra, dilengkapi wisata susur Sungai Maron yang rindang.",
    highlights: [
      "Pantai Klayar & Seruling Samudra",
      "Susur Sungai Maron (Amazon-nya Jawa)",
      "Goa Gong & Pantai Kasap",
      "Pantai Watu Karung",
    ],
    recommendedPackages: ["Open Trip", "Private Trip", "Family Gathering"],
    image: "/images/destinations/pacitan.webp",
    featured: true,
  },
  {
    slug: "semarang",
    name: "Semarang",
    province: "Jawa Tengah",
    region: "Jawa Tengah & DIY",
    category: "Budaya & Sejarah",
    rating: 4.8,
    duration: "1–3 Hari",
    bestTime: "Sepanjang Tahun",
    tagline: "Pesona arsitektur Lawang Sewu, Kota Lama, dan kuliner legendaris",
    shortDescription:
      "Kota pelabuhan bersejarah dengan kemegahan Lawang Sewu, Kota Lama bergaya Eropa klasik, Sam Poo Kong, hingga wisata religi Masjid Agung.",
    description:
      "Semarang menyimpan perpaduan arsitektur kolonial, akulturasi budaya Tionghoa-Jawa, serta cita rasa kuliner khas pesisir utara. Ikon bersejarah Lawang Sewu dan kawasan Kota Lama menghadirkan suasana fotogenik penuh cerita masa lampau, sementara Klenteng Sam Poo Kong dan Masjid Agung Jawa Tengah menjadikan Semarang pilihan kuat untuk wisata edukasi dan religi.",
    highlights: [
      "Lawang Sewu & Kawasan Kota Lama",
      "Klenteng Sam Poo Kong",
      "Masjid Agung Jawa Tengah (MAJT)",
      "Dusun Semilir & Kuliner Lumpia Semarang",
    ],
    recommendedPackages: ["Study Tour", "Religi Tour", "Corporate Trip"],
    image: "/images/destinations/semarang.webp",
  },
  {
    slug: "wonosobo",
    name: "Wonosobo",
    province: "Jawa Tengah",
    region: "Jawa Tengah & DIY",
    category: "Budaya & Sejarah",
    rating: 4.8,
    duration: "1–2 Hari",
    bestTime: "Mei – September",
    tagline: "Kompleks Candi Arjuna yang sakral di tengah lanskap pegunungan",
    shortDescription:
      "Gerbang wisata sejarah Candi Arjuna peninggalan Hindu kuno abad ke-8 dengan latar perbukitan hijau yang tenang dan sejuk.",
    description:
      "Wonosobo menjadi pintu gerbang menuju keindahan sejarah dan alam Jawa Tengah, dengan salah satu permata utamanya adalah Kompleks Candi Arjuna di kawasan Dieng. Sebagai salah satu candi Hindu tertua di Jawa, detail arsitektur batu andesit yang berdiri gagah di hamparan padang rumput berlatar pegunungan hijau menawarkan pengalaman budaya dan fotografi yang tak tergantikan.",
    highlights: [
      "Kompleks Candi Arjuna",
      "Kebun Teh Tambi & Telaga Menjer",
      "Kahyangan Skyline Wonosobo",
      "Sentra Oleh-Oleh Carica & Purwaceng",
    ],
    recommendedPackages: ["Study Tour", "Open Trip", "Religi Tour", "Private Trip"],
    image: "/images/destinations/wonosobo.webp",
  },
  {
    slug: "jakarta",
    name: "Jakarta",
    province: "DKI Jakarta",
    region: "Jawa Barat & DKI",
    category: "Kota & Kuliner",
    rating: 4.7,
    duration: "1–3 Hari",
    bestTime: "Sepanjang Tahun",
    tagline: "Dinamika ibu kota, kemegahan Monas, dan wisata edukasi modern",
    shortDescription:
      "Monumen Nasional (Monas), Masjid Istiqlal, kawasan sejarah Kota Tua, Taman Mini Indonesia Indah, hingga rekreasi Ancol.",
    description:
      "Jakarta menyajikan pengalaman wisata urban, sejarah kebangsaan, dan edukasi yang lengkap. Monumen Nasional (Monas) di jantung Lapangan Merdeka menjadi simbol kebanggaan bangsa yang wajib dikunjungi, berdampingan dengan Masjid Istiqlal, Museum Nasional, Kota Tua Batavia, Taman Mini Indonesia Indah (TMII), serta taman hiburan Ancol yang favorit untuk rombongan sekolah maupun perusahaan.",
    highlights: [
      "Monumen Nasional (Monas) & Museum Sejarah",
      "Masjid Istiqlal & Katedral Jakarta",
      "Kawasan Kota Tua & Taman Mini (TMII)",
      "Dufan, Sea World & Pantai Ancol",
    ],
    recommendedPackages: ["Study Tour", "Religi Tour", "Corporate Trip"],
    image: "/images/destinations/jakarta.webp",
  },
  {
    slug: "pangandaran",
    name: "Pangandaran",
    province: "Jawa Barat",
    region: "Jawa Barat & DKI",
    category: "Pantai & Bahari",
    rating: 4.8,
    duration: "2–3 Hari",
    bestTime: "April – Oktober",
    tagline: "Pantai pasir putih, cagar alam, dan petualangan Green Canyon",
    shortDescription:
      "Keindahan Pantai Timur & Barat Pangandaran untuk sunrise dan sunset sekaligus, Cagar Alam Pananjung, dan body rafting Green Canyon.",
    description:
      "Pantai Pangandaran di pesisir selatan Jawa Barat menawarkan keunikan langka: menikmati matahari terbit di Pantai Timur dan matahari terbenam di Pantai Barat pada lokasi yang sama. Dikelilingi Cagar Alam Pananjung yang kaya flora fauna, pasir putih yang landai, serta petualangan seru body rafting di Green Canyon dan Citumang, Pangandaran sangat cocok untuk liburan rombongan maupun keluarga.",
    highlights: [
      "Pantai Pasir Putih & Cagar Alam Pananjung",
      "Sunrise Pantai Timur & Sunset Pantai Barat",
      "Body Rafting Green Canyon / Citumang",
      "Wisata Seafood Segar Pesisir Pangandaran",
    ],
    recommendedPackages: ["Family Gathering", "Outbond", "Corporate Trip", "Private Trip"],
    image: "/images/destinations/pangandaran.webp",
  },
];

export function getDestinationBySlug(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}
