# Faaz Wisata — Tour & Travel Nusantara

Website resmi **Faaz Tour & Travel (Faaz Wisata)** yang dibangun ulang secara menyeluruh menggunakan **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS**, dioptimasi untuk performa tinggi dan deployment di **Vercel**.

## Fitur Utama

- **Desain Modern Tropical Clean & 100% Responsif** (mobile, tablet, desktop)
- **Quick Trip Finder** di beranda untuk memilih destinasi, paket, dan jumlah peserta secara instan
- **12 Destinasi Wisata Indonesia** lengkap dengan pencarian, filter wilayah & kategori, serta halaman detail SEO-friendly (`/destinasi/[slug]`)
- **8 Kategori Paket Tour** interaktif (Open Trip, Private Trip, Corporate Trip, Study Tour, Religi Tour, Family Gathering, Outbond, Honeymoon)
- **Galeri Dokumentasi Nyata** dengan Lightbox viewer interaktif
- **Trip Planner (`/daftar`) & Kontak (`/kontak`)** terintegrasi langsung ke WhatsApp resmi Faaz Wisata dan siap dihubungkan ke database
- **Optimasi Aset WebP** dengan ukuran ringan dan pemuatan cepat

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## Build Produksi & Deploy ke Vercel

```bash
npm run build
npm run start
```

Untuk deployment di Vercel, cukup hubungkan repositori ini di dashboard [Vercel](https://vercel.com) atau jalankan:

```bash
npx vercel --prod
```
