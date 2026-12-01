export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  packageType: string;
  image: string;
  span?: "wide" | "normal";
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Rombongan Holiday Bali di Tebing Pantai Melasti",
    location: "Pantai Melasti Ungasan, Bali",
    packageType: "Corporate & Group Trip",
    image: "/images/gallery/bali-melasti.webp",
    span: "wide",
  },
  {
    id: "g2",
    title: "Kunjungan Rombongan di Pura Ulun Danu Bratan",
    location: "Bedugul, Bali",
    packageType: "Study & Group Tour",
    image: "/images/gallery/bali-bedugul.webp",
    span: "normal",
  },
  {
    id: "g3",
    title: "Explore Dataran Tinggi Dieng & Candi Arjuna",
    location: "Dieng, Jawa Tengah",
    packageType: "Open Trip",
    image: "/images/gallery/dieng-group.webp",
    span: "normal",
  },
  {
    id: "g4",
    title: "Kebersamaan Family Gathering di Tepi Pantai",
    location: "Pantai Bali",
    packageType: "Family Gathering",
    image: "/images/gallery/family-beach.webp",
    span: "normal",
  },
  {
    id: "g5",
    title: "Keceriaan Private Trip Rombongan Sahabat",
    location: "Wisata Pantai Nusantara",
    packageType: "Private Trip",
    image: "/images/gallery/private-beach.webp",
    span: "normal",
  },
];
