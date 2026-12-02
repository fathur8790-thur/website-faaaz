# Roadmap Pengembangan: Integrasi Email Inbox (`/kontak` & `/daftar`) & Admin Dashboard

Dokumen ini menyimpan blueprint teknis siap-eksekusi untuk pengembangan **Faaz Wisata** tahap berikutnya, sambil mempertahankan alur formulir WhatsApp yang sedang berjalan di produksi (`https://website-faaaz.vercel.app`).

---

## 1. Kondisi Saat Ini (Produksi Aktif)

Kedua formulir saat ini berjalan di sisi klien (*client-side*) dan mengarahkan ringkasan pesan ke WhatsApp resmi Faaz Wisata (`6281510018096`, didefinisikan di `src/data/site.ts`):

- **`/kontak`** — `src/components/ContactFeedbackForm.tsx`
  - Field aktif: `name`, `email`, `subject`, `message`
  - Output saat submit: link WhatsApp terformat melalui `buildWhatsAppUrl(...)`.
- **`/daftar`** — `src/components/BookingPlannerForm.tsx`
  - Field aktif: `fullName`, `phone`, `email`, `selectedPackage`, `selectedDestinations`, `participants`, `departureDate`, `returnDate`, `notes`
  - Output saat submit: link WhatsApp terformat melalui `buildWhatsAppUrl(...)`.

---

## 2. Fase 1B — Integrasi Email Inbox (`/kontak` & `/daftar`)

**Tujuan:** Setiap kali pengunjung mengirim formulir di `/kontak` atau `/daftar`, pesan otomatis masuk ke inbox email **`faaztour.travel23@gmail.com`** lewat Next.js Serverless API Route di Vercel, dengan tetap menyediakan tombol lanjutan ke WhatsApp di layar konfirmasi sukses.

### 2.1 Pilihan Provider Email (Pilih Salah Satu Saat Eksekusi)

| Aspek | Opsi 1: Gmail SMTP (`nodemailer`) | Opsi 2: Resend API (`resend`) |
| :--- | :--- | :--- |
| **Kebutuhan Setup** | Aktifkan 2FA di akun `faaztour.travel23@gmail.com` lalu buat **Google App Password** 16 karakter | Daftar di `resend.com`, ambil `RESEND_API_KEY` |
| **Kuota Gratis** | Mengikuti batas kirim harian Gmail | 3.000 email/bulan gratis (100 email/hari) |
| **Kelebihan** | Langsung pakai akun Gmail sendiri tanpa daftar layanan baru | Sangat stabil di serverless/edge Vercel, analitik delivery jelas |
| **Catatan Domain** | Pengirim langsung alamat Gmail sendiri | Tanpa domain custom, memakai `onboarding@resend.dev` ke email terdaftar |

### 2.2 Environment Variables (`.env.local` & Vercel Project Settings)

```env
CONTACT_TO_EMAIL=faaztour.travel23@gmail.com

# Jika memakai Gmail SMTP (Nodemailer)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=465
SMTP_USER=faaztour.travel23@gmail.com
SMTP_PASS=xxxx-xxxx-xxxx-xxxx

# Jika memakai Resend
# RESEND_API_KEY=re_xxxxxxxxxxxxx
```

### 2.3 Arsitektur File yang Perlu Ditambahkan / Diubah

1. **`src/lib/mailer.ts` (Baru)**
   - Helper `escapeHtml(text)` untuk mencegah injeksi HTML di badan email.
   - Helper validasi format email & pengecekan *honeypot field* (jika field tersembunyi terisi, anggap bot dan tolak halus).
   - Fungsi pengirim email dengan header `replyTo` diarahkan ke email pengunjung agar admin bisa langsung klik **Reply** dari Gmail.

2. **`src/app/api/contact/route.ts` (Baru — `POST /api/contact`)**
   - Payload JSON:
     ```ts
     {
       name: string;
       email: string;
       subject: string;
       message: string;
       honeypot?: string;
     }
     ```
   - Validasi server-side (`400 Bad Request` bila field wajib kosong/format email salah).
   - Subjek email: `[Faaz Wisata Kontak] <subject> — <name>`.

3. **`src/app/api/booking/route.ts` (Baru — `POST /api/booking`)**
   - Payload JSON:
     ```ts
     {
       fullName: string;
       phone: string;
       email?: string;
       selectedPackage: string;
       selectedDestinations: string[];
       participants: string;
       departureDate?: string;
       returnDate?: string;
       notes?: string;
       honeypot?: string;
     }
     ```
   - Validasi server-side: nomor HP 9–15 digit, minimal 1 destinasi, `returnDate >= departureDate`.
   - Subjek email: `[Faaz Wisata Trip] <selectedPackage> — <fullName>`.

4. **Pembaruan UI Client (`ContactFeedbackForm.tsx` & `BookingPlannerForm.tsx`)**
   - Tambah input honeypot tersembunyi (`tabIndex={-1}`, `aria-hidden="true"`, disembunyikan secara visual).
   - Tambah state `isSubmitting` agar tombol submit mencegah klik ganda.
   - Panggil `fetch("/api/contact")` / `fetch("/api/booking")`:
     - Jika sukses (`200`): tampilkan konfirmasi bahwa data telah masuk ke inbox tim Faaz Wisata, plus tombol sekunder **"Lanjutkan juga via WhatsApp"**.
     - Jika gagal / env belum aktif: tampilkan pesan ramah dengan tombol fallback WhatsApp agar data pengunjung tetap bisa terkirim.

---

## 3. Fase 2 — Admin Dashboard (`/admin`)

**Status:** Disimpan untuk pengembangan tahap berikutnya.

### 3.1 Kapan Dashboard Admin Layak Dibangun
- Jumlah pesan `/kontak` dan leads `/daftar` sudah cukup tinggi sehingga perlu tracking status follow-up (*Baru → Dihubungi → DP → Selesai*).
- Admin ingin menyetujui kritik/saran positif untuk tampil langsung sebagai testimoni di halaman utama.
- Admin ingin mengubah harga paket, jadwal Open Trip, atau menambah foto galeri mandiri tanpa edit kode.

### 3.2 Rekomendasi Stack & Skema Database (Supabase PostgreSQL + Auth)

Gunakan **Supabase** karena ringan, gratis untuk tahap awal, terintegrasi mulus dengan Vercel, dan sudah menyediakan Autentikasi + PostgreSQL + Storage gambar.

#### Rancangan Tabel Awal

1. **`contact_messages`**
   - `id` (`uuid`, primary key)
   - `name` (`text`)
   - `email` (`text`)
   - `subject` (`text`)
   - `message` (`text`)
   - `status` (`text`: `'unread' | 'replied' | 'archived'`)
   - `created_at` (`timestamptz`)

2. **`trip_bookings`**
   - `id` (`uuid`, primary key)
   - `full_name` (`text`)
   - `phone` (`text`)
   - `email` (`text`, nullable)
   - `package_name` (`text`)
   - `destinations` (`text[]`)
   - `participants` (`text`)
   - `departure_date` (`date`, nullable)
   - `return_date` (`date`, nullable)
   - `notes` (`text`, nullable)
   - `status` (`text`: `'new' | 'contacted' | 'confirmed' | 'cancelled'`)
   - `created_at` (`timestamptz`)

3. **`testimonials`**
   - `id` (`uuid`, primary key)
   - `name` (`text`)
   - `role` (`text`)
   - `trip` (`text`)
   - `quote` (`text`)
   - `rating` (`smallint`, 1–5)
   - `is_published` (`boolean`, default `false`)
   - `created_at` (`timestamptz`)

#### Keamanan Wajib Saat Fase 2 Dibangun
- Aktifkan **Row Level Security (RLS)** di seluruh tabel:
  - Publik hanya diizinkan `INSERT` (untuk form) atau `SELECT` pada `testimonials` di mana `is_published = true`.
  - Akses `SELECT`, `UPDATE`, `DELETE` seluruh data pesan & booking hanya untuk user admin yang lolos autentikasi Supabase Auth.
- Lindungi rute `/admin/**` dan `/api/admin/**` melalui Next.js Middleware + verifikasi sesi di server.
