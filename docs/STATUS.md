# Status Pengerjaan — Batik Okra

Terakhir diperbarui: **2026-12-02** oleh Anshari Shidqi (frontend)

Legenda: ✅ selesai · 🟡 sedang dikerjakan · ⬜ belum mulai · ⛔ terblokir

## Frontend (Anshari Shidqi)

| # | Step | Status | Tanggal | Catatan |
|---|---|---|---|---|
| 1 | Scaffold Next.js 14 + TS + Tailwind | ✅ | 2026-11-23 | App Router, `src/`, alias `@/*` |
| 2 | Project Supabase + tabel + RLS + seed | ✅ | 2026-12-02 | Project `jwliwrtbhwvlkhxtllpo` live: tabel `products` + RLS + Realtime + bucket `produk` (20 foto, public read) + 2 Edge Function. Seed 20 motif asli sudah dijalankan; `image_url` memakai URL Storage (bukan `/assets/`) |
| 3 | Konstanta & komponen dasar | ✅ | 2026-11-23 | `constants.ts`, `supabase.ts`, `types.ts`, Header/Footer/StatusBadge/ProductCard/TanyaButton, font Inter, route group `(publik)` |
| 4 | Beranda | ✅ | 2026-11-23 | 9 section Figma; produk dari `mock-products.ts` (TODO Step 5); gambar memakai foto asli sejak Step 5 |
| 5 | Katalog + filter + empty state | ✅ | 2026-11-23 | Filter search/ketersediaan/kategori/warna/asal/harga + reset, sort Terbaru/Harga, Load More, 2 empty state; data masih `mock-products.ts` (20 produk) |
| 6 | Detail produk (TERSEDIA/TERJUAL) | ✅ | 2026-11-24 | `/produk/[kode]` statis 20 kode; badge otomatis, gambar `opacity-55` + Sold Banner saat TERJUAL, tombol WA berisi nama+kode, Motif Mirip maks 4 |
| 7 | Kunjungi + tombol chat | ✅ | 2026-11-24 | `/kunjungi`: alamat, jam buka, tiket workshop, tips, peta Google Maps embed + tombol buka Maps, 3 kartu aktivitas, kartu WA/IG, FAQ `<details>`; tombol chat mengambang dari layout `(publik)` |
| 8 | Realtime status produk | ✅ | 2026-12-02 | Subscribe `postgres_changes` UPDATE di `KatalogClient`; diuji live 2 tab: admin menandai Parang Okra TERJUAL → badge di `/katalog` berubah tanpa reload, lalu balik TERSEDIA |
| 9 | Login admin | ✅ | 2026-12-02 | `/login` + `middleware.ts` (`@supabase/ssr`); diuji dengan akun `admin@batikokra.com`: login → redirect `/admin`, `/admin` tanpa sesi → `/login` |
| 10 | Dashboard admin | ✅ | 2026-12-01 | `/admin`: Total/Tersedia/Terjual dari `count` query (`getStatistik`) — tampil 20/16/4 sesuai data seed |
| 11 | Kelola produk (toggle status + konfirmasi) | ✅ | 2026-12-02 | `/admin/produk`: tabel + paginasi 10/halaman sesuai frame 829:1478, tombol dua arah + dialog konfirmasi + empty state 829:1593; toggle dua arah diuji ke DB |
| 12 | Form tambah produk + AI description | ✅ | 2026-12-02 | `/admin/produk/baru`: upload foto ke bucket `produk`, panggil `ai-describe`, deskripsi/kategori/warna/pola bisa diedit, fallback manual; diuji manual: upload foto + AI (keyakinan 0.95) + simpan produk tampil di katalog |
| 13 | UI chatbot | ✅ | 2026-12-02 | `ChatWidget` sesuai frame 829:990: sapaan, 3 chip, bubble user/bot, kartu rekomendasi (foto/harga/badge), input + counter 500; diuji di browser (390px): tanya "Kawung Biru" dijawab "sudah terjual" + 3 kartu motif mirip |
| 14 | Verifikasi visual & fungsional | ✅ | 2026-12-02 | Semua route 200/404 sesuai, tidak ada overflow horizontal di 390px (9 halaman), filter/pencarian/reset katalog benar, semua tombol WA ke `6282260793266`, login/toggle/realtime terbukti, 20/20 foto Storage HTTP 200, form tambah produk & tabel kelola dirapikan untuk layar kecil |
| 15 | Deploy Vercel + UAT | ⬜ | | |
| 16 | Redesign admin (sidebar + dashboard + badge fitur) | ✅ | 2026-12-02 | `admin/layout.tsx` jadi sidebar hitam + drawer mobile; dashboard: 4 kartu angka (total/tersedia/terjual/nilai stok), profil admin login, 5 produk terbaru. Komponen `FeatureBadge` (`On Going`/`Next Update`) menandai fitur yang UI-nya siap tapi backend belum ada |
| 17 | Kelola produk: edit, hapus, cari | ✅ | 2026-12-02 | Form produk diekstrak ke `admin/produk/ProdukForm.tsx` (dipakai `baru` & `[kode]/edit`); hapus produk + konfirmasi (RLS `authenticated`); pencarian nama/kode di tabel. Bug lama ikut diperbaiki: `step={1000}` pada input harga membuat harga bulat ditolak validasi browser sehingga produk tidak bisa disimpan |
| 18 | Halaman Konten (badge Next Update) + Pengaturan | ✅ | 2026-12-02 | `/admin/konten/[slug]` menampilkan alamat, jam buka, WhatsApp dari `constants.ts` dalam keadaan read-only + badge `Next Update` (butuh tabel konten, belum ada). `/admin/pengaturan` hanya menampilkan identitas: nama tetap "Admin Batik Okra", email dari sesi login, read-only (ganti email/password lewat dashboard Supabase) |

## Backend (partner)

| # | Item | Status | Tanggal | Catatan |
|---|---|---|---|---|
| B1 | Supabase project, tabel `products`, RLS, Realtime, Storage | ✅ | | SQL ada di `PANDUAN_PENGERJAAN.md` Step 2 |
| B2 | Seed data produk | ✅ | | 10–15 produk |
| B3 | Edge Function `ai-describe` (AI Vision) | ✅ | | kontrak: foto → `{ deskripsi, motif, warna, pola, keyakinan }` |
| B4 | Edge Function `chatbot` (scoped + recommender) | ✅ | | kontrak: `{ pertanyaan }` → `{ jawaban, rekomendasi[] }` |
| B5 | Unit test scope-check & recommender | ✅ | | wajib per `docs/project-context.md` |

## Butuh dari partner

- Pastikan **1 akun admin** sudah dibuat di Supabase Authentication → Users (wajib untuk Step 9).
- Pastikan **`GOOGLE_AI_API_KEY`** sudah di-set sebagai secret Edge Function (baru terbukti saat Step 12).
- `ai-describe` hanya mengecek ada/tidaknya header `Authorization`, belum memverifikasi tokennya — siapa pun yang punya anon key bisa memanggil dan memakai kuota AI. Disarankan tambah `supabase.auth.getUser(token)`.

## Kendala / Catatan

- Design Figma hanya desktop; adaptasi mobile dibuat di sisi frontend.
- Alamat & jam buka terpusat di `src/lib/constants.ts` (`ALAMAT`, `JAM_BUKA`): Senin–Jumat 08.00–17.00, Sabtu 08.00–14.00, Minggu tutup. Frame Beranda Figma masih menulis "Senin–Sabtu 08.00–17.00" — Figma belum diperbarui, kode mengikuti keputusan pengelola.
- Nomor WhatsApp admin: `+62 822-6079-3266` (dipakai semua tombol WA) dan `+62 881-8160-672` (hanya ditampilkan di `/kunjungi`). Terpusat di `src/lib/constants.ts`.
- Jawaban FAQ 2–5 di `/kunjungi` masih teks placeholder prototype (Figma hanya mengisi FAQ 1).
- Public signup Supabase **masih ON** per 2026-12-02 (`disable_signup=false`). Wajib dimatikan di Authentication → Providers → Email sebelum deploy: policy `products` memberi hak tulis ke **semua** user `authenticated`, jadi siapa pun yang bisa signup otomatis jadi "admin".
- `ai-describe` bisa mengembalikan kategori `sogan`/`kontemporer` yang belum ada di `KATEGORI_OPTIONS` (masih 4 mengikuti Figma) — admin memilih kategori manual di form.
- Login memakai **email + password** (PANDUAN Step 9). Frame Figma `829:1355` menulis "Nama pengguna" karena masih prototype; label form memakai "Email" agar sesuai Supabase Auth.
- Kartu rekomendasi chatbot mengambil `harga`/`status`/`image_url` langsung dari tabel (RLS publik), karena kontrak `chatbot` hanya mengirim `{kode, nama, link}` dan tidak diubah (milik partner).
- Verifikasi mobile 390px harus lewat emulasi DevTools/CDP: Chrome headless `--window-size=390,844` dipaksa minimum ~500px, jadi screenshot terlihat terpotong padahal layout tidak overflow (dicek `scrollWidth === innerWidth`).

## Riwayat

| Tanggal | Perubahan |
|---|---|
| 2026-12-02 | Redesign UI admin (Step 16–18): sidebar + drawer mobile, dashboard buku-stok (4 kartu angka, profil admin, produk terbaru), edit/hapus/cari produk, halaman Konten read-only berbadge `Next Update`, halaman Pengaturan read-only (nama tetap "Admin Batik Okra", email dari sesi). Perbaikan bug: input harga `step=1000` menolak harga bulat sehingga form simpan produk selalu gagal. Backend tidak berubah (tetap tabel `products` + Auth). |
| 2026-12-02 | Seed 20 motif asli dijalankan + 20 foto dipindah ke Storage bucket `produk` (semua `image_url` jadi URL Storage, 20/20 HTTP 200). Akun admin `admin@batikokra.com` dibuat; login, toggle status, realtime, dan chatbot diuji. `ADMIN_BYPASS` dihapus dari `.env.local`. README ditambah bagian akun demo |
| 2026-12-02 | Step 14 (verifikasi): 9 halaman dicek di 390px tanpa overflow horizontal, filter/pencarian katalog & semua tautan WA benar, panel chat diuji di browser. Polish admin: header kelola produk menumpuk di mobile, tabel jadi kartu di bawah `sm`, input foto diganti tombol `PILIH FOTO` + nama berkas |
| 2026-12-01 | Fase 4 tampilan disamakan dengan frame Figma: Admin Bar `829:1434`, login `829:1355`, dashboard `829:1433` (2 kartu aksi + strip statistik), kelola produk `829:1478` (tabel + paginasi) & empty state `829:1593`. Fase 5: `ChatWidget` sesuai frame `829:990` (chip, bubble, kartu rekomendasi, counter 500), menggantikan `TanyaButton` polos di layout publik |
| 2026-12-01 | Fase 4: dashboard admin (count query), kelola produk (toggle dua arah + dialog konfirmasi + empty state), form tambah produk (upload Storage + `ai-describe` + fallback manual). Bypass admin sementara lewat `ADMIN_BYPASS=1` untuk pratinjau lokal |
| 2026-12-01 | Step 8a ✅: data publik pindah dari `mock-products.ts` ke Supabase (`src/lib/products.ts`, `mock-products.ts` dihapus). Beranda/Katalog/Detail render per request; detail tidak lagi SSG 20 kode tetap |
| 2026-12-01 | Step 8b + 9 (kode): Realtime badge katalog, `/login`, `middleware.ts` proteksi `/admin/*`; uji live menunggu akun admin |
| 2026-12-01 | Step 2 ✅: project Supabase live (tabel, RLS, Realtime, bucket, 2 Edge Function), `.env.local` + `.env.example` dibuat. Seed diganti 20 produk asli (kode slug, foto `/assets/`, `created_at` eksplisit, 16 TERSEDIA / 4 TERJUAL) — perlu dijalankan sekali di SQL Editor |
| 2026-11-24 | Polish publik: nomor WA asli (+62 822-6079-3266 untuk tombol, +62 881-8160-672 tampil di `/kunjungi`), menu navigasi mobile, halaman 404 Bahasa Indonesia, metadata `/katalog` |
| 2026-11-24 | Step 7: halaman `/kunjungi` (alamat, jam buka, tiket, tips, peta, aktivitas, kontak, FAQ) + 3 foto aktivitas dari Figma; alamat & jam buka dipindah ke `constants.ts` (Sen–Jum 08.00–17.00, Sab 08.00–14.00, Minggu tutup) |
| 2026-11-24 | Step 6: halaman `/produk/[kode]` (detail TERSEDIA & TERJUAL, produk mirip) + deskripsi/pola di `mock-products.ts` |
| 2026-11-23 | Step 5: halaman `/katalog` (filter, sort, Load More, empty search & empty filter) + `mock-products.ts` jadi 20 produk berfoto asli; Beranda mengambil 4 motif terbaru |
| 2026-11-23 | Step 4: Beranda (9 section) memakai `mock-products.ts` — ProductCard & badge TERJUAL terbukti jalan |
| 2026-11-23 | Step 3: konstanta status/WA + client Supabase + 5 komponen dasar (Header, Footer, StatusBadge, ProductCard, TanyaButton) + font Inter + route group `(publik)` |
| 2026-11-23 | Scaffold project + repo terhubung GitHub; dokumen acuan dipindah ke `docs/` |
