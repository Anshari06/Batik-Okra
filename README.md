# Batik Okra — Katalog Digital Batik Surabaya

Katalog digital produk eksklusif **Kampung Batik Okra Surabaya**. Satu motif hanya dibuat satu kali,
jadi katalog ini bukan toko biasa: begitu sebuah motif terjual, produknya tetap tampil sebagai arsip.

![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=nextdotjs)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%2B%20Auth-3ECF8E?logo=supabase&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)

## 📸 Tampilan

| Beranda | Katalog |
|---|---|
| ![Beranda](docs/screenshots/beranda.jpg) | ![Katalog](docs/screenshots/katalog.jpg) |
| **Detail motif (TERJUAL)** | **Kelola produk (admin)** |
| ![Detail produk terjual](docs/screenshots/detail-terjual.jpg) | ![Kelola produk](docs/screenshots/admin-produk.jpg) |

## ✨ Fitur

**Publik**
- Beranda 9 section: hero, tentang kampung, proses membatik, motif terbaru, testimoni, kontak
- Katalog dengan pencarian, filter (ketersediaan, kategori, warna, asal, harga), sort, dan Load More
- Detail motif: badge TERSEDIA/TERJUAL, foto produk terjual diredupkan + banner, tombol WhatsApp
- Halaman kunjungi: alamat, jam buka, peta, tiket workshop, FAQ
- Chatbot AI: tanya ketersediaan motif, jawaban + kartu rekomendasi motif serupa

**Admin**
- Login email + password (Supabase Auth, cookie session lewat `@supabase/ssr`)
- Dashboard statistik: total / tersedia / terjual
- Kelola produk: ubah status dua arah dengan dialog konfirmasi + paginasi
- Tambah produk: upload foto ke Storage, deskripsi diisi otomatis oleh AI (bisa diedit)
- Badge status di katalog berubah **realtime** tanpa reload (Supabase Realtime)

## 🧱 Tech Stack

| Teknologi | Dipakai untuk |
|---|---|
| Next.js 14 (App Router) | Routing & rendering halaman |
| TypeScript (strict) | Tipe data produk, filter, dan respons API |
| Tailwind CSS 3 | Styling, mengikuti design system dari Figma |
| Supabase | Postgres, Auth, Storage, Realtime, Edge Functions |
| Vercel | Hosting produksi |
| Figma | Sumber desain (file `BatikOkra`, halaman utama) |

## 🔑 Akun Admin (Demo)

> ### ⚠️ Akun demo — ganti sebelum produksi
>
> | | |
> |---|---|
> | **Email** | `admin@batikokra.com` |
> | **Password** | `123456` |
> | **Halaman login** | `/login` → redirect otomatis ke `/admin` |
>
> Akun dibuat manual di **Supabase → Authentication → Users** (bukan signup publik).
> Repo ini publik, jadi kredensial di atas bisa dilihat siapa pun — **ganti password**
> di dashboard Supabase sebelum situs dipakai produksi.

## 🗺 Halaman & Route

| Route | Isi | Akses |
|---|---|---|
| `/` | Beranda | Publik |
| `/katalog` | Katalog + filter | Publik |
| `/produk/[kode]` | Detail motif (`kode` = slug nama) | Publik |
| `/kunjungi` | Alamat, jam buka, peta, FAQ | Publik |
| `/login` | Login admin | Publik |
| `/admin` | Dashboard statistik | Admin |
| `/admin/produk` | Kelola status produk | Admin |
| `/admin/produk/baru` | Tambah produk + deskripsi AI | Admin |

## 🗄 Data & Storage

Tabel `products` (Supabase Postgres):

| Kolom | Keterangan |
|---|---|
| `kode` | slug unik, dipakai di URL `/produk/[kode]` |
| `nama`, `kategori`, `pola`, `asal` | atribut motif |
| `warna` | array teks |
| `harga` | integer rupiah |
| `status` | hanya `TERSEDIA` atau `TERJUAL` |
| `deskripsi` | hasil AI atau manual |
| `image_url` | URL publik foto di bucket `produk` |
| `created_at` | dasar sort "Terbaru" |

- **RLS**: publik hanya `SELECT`; `INSERT`/`UPDATE`/`DELETE` hanya untuk user login.
- **Realtime**: publication `supabase_realtime` pada tabel `products` (badge katalog).
- **Storage**: bucket `produk` (public read), foto baru dari form admin masuk ke sini.
- **Edge Functions**: `ai-describe` (foto → deskripsi) dan `chatbot` (tanya jawab + rekomendasi).
  API key AI hanya ada di server, tidak pernah dikirim ke browser.

## 🚀 Menjalankan Lokal

Prasyarat: **Node.js 18.17+** dan akses ke project Supabase.

```bash
npm install
npm run dev      # http://localhost:3000
```

Buat **`.env.local`** (sudah masuk `.gitignore`, jangan di-commit):

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Cek versi produksi:

```bash
npm run build
npm start
```

## 📁 Struktur Folder

```
src/app            # halaman (route group (publik) + admin + login)
src/components     # komponen reusable (Header, ProductCard, StatusBadge, ChatWidget, ...)
src/lib            # akses data Supabase, konstanta, tipe
supabase/migrations# skema tabel, RLS, bucket Storage
supabase/functions # Edge Functions ai-describe & chatbot
docs/              # dokumen perencanaan, status, screenshot
```

## 👥 Tim & Pembagian Kerja

| Peran | Nama | Fokus di proyek ini | Deliverable |
|---|---|---|---|
| System/Business Analyst | Muhammad Fachriditya | User stories & acceptance criteria (FR-01…FR-06), prioritas MoSCoW, analisis usability | Product backlog, acceptance criteria, laporan analisis |
| UI/UX Designer | Abdullah Azzam | Wireframe → mockup Figma (beranda, katalog, detail, admin, chatbot), design system, handoff | File Figma `BatikOkra`, aset visual |
| Frontend Developer | **Muhammad Anshari Shidqi** | Implementasi UI Next.js 14, komponen reusable, integrasi Supabase, responsif, perbaikan bug UI | Aplikasi web (`src/app`, `src/components`) |
| Backend Developer | Ananda Farrel A.S. | Skema `products` + RLS, Storage `produk`, Edge Functions `ai-describe` & `chatbot`, keamanan | Migrasi SQL, Edge Function, dokumentasi endpoint |
| QA/Tester | Muhammad Rizki Ibrahim | Test case, functional/regression/smoke test, usability testing, bug report | Test case, bug report, rekap feedback |

**Aturan kerja**
- Setiap selesai satu step → perbarui [`docs/STATUS.md`](docs/STATUS.md) (centang + tanggal)
- Kerja di branch `feat/…` / `fix/…` / `docs/…`, kirim Pull Request — jangan push langsung ke `main`
- `.env.local` milik masing-masing; jangan pernah commit secret atau service role key
- Kontrak API di [`docs/PANDUAN_PENGERJAAN.md`](docs/PANDUAN_PENGERJAAN.md) adalah kesepakatan tim

## ☁️ Deploy

1. Push ke GitHub → import repo di Vercel
2. Set environment variables: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`
3. Di Supabase → Authentication → URL Configuration, tambahkan domain Vercel ke **Redirect URLs**
4. Pastikan **Allow new users to sign up** = OFF (admin dibuat manual, bukan signup publik)
5. Deploy, lalu uji ulang login, toggle status, dan realtime di domain produksi

## 📚 Dokumen & Aset

| Dokumen | Isi |
|---|---|
| [Figma — BatikOkra](https://www.figma.com/design/1C3LURq61vXlgQ9WKA7ksI/BatikOkra?node-id=1-2) | Desain UI: wireframe, mockup, prototype, design system |
| [Google Sheets — Milestone Batik](https://docs.google.com/spreadsheets/d/1LlxqZmg90j62YxSEOQgUx6MvELVFDlA3WIlkpNlsGec/edit?usp=sharing) | Gantt chart, role & jobdesk, milestone (Minggu 9–16) |
| [Google Docs — BRD, FSD & UTS](https://docs.google.com/document/d/1hT3wk2__-UpXTn6s444TSbD2DzHP5UOfSvdxo0zMrMk/edit?usp=drive_link) | Laporan analisis & dokumen akhir Kelompok 3 |
| [`docs/STATUS.md`](docs/STATUS.md) | Progress pengerjaan + pembagian tugas |
| [`docs/PANDUAN_PENGERJAAN.md`](docs/PANDUAN_PENGERJAAN.md) | Rencana step-by-step, skema DB, peta Figma → route |
| [`docs/project-context.md`](docs/project-context.md) | Aturan teknis & domain wajib |
| [`docs/PRD_Katalog_Batik_Okra.md`](docs/PRD_Katalog_Batik_Okra.md) | Kebutuhan fungsional (FR-01…FR-06) |
| [`docs/BRD_Katalog_Batik_Okra.md`](docs/BRD_Katalog_Batik_Okra.md) | Konteks bisnis |

## 📝 Catatan

- Tugas mata kuliah **Desain Thinking (TI-C2)**, Universitas Airlangga — Kelompok 3.
- Motif dan foto milik Kampung Batik Okra Surabaya.
- Aturan yang tidak boleh dilanggar: **1 motif = 1 produk**, produk terjual tetap tampil,
  status hanya `TERSEDIA`/`TERJUAL`, dan semua teks UI Bahasa Indonesia.
