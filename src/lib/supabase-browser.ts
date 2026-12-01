import { createBrowserClient } from "@supabase/ssr";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!url || !anonKey) {
  throw new Error(
    "Env Supabase belum diisi. Salin ke .env.local: NEXT_PUBLIC_SUPABASE_URL dan NEXT_PUBLIC_SUPABASE_ANON_KEY (lihat PANDUAN_PENGERJAAN.md Step 2)."
  );
}

// Client berbasis cookie: dipakai halaman login & admin supaya middleware bisa
// membaca sesi. Untuk baca data publik tetap pakai `@/lib/supabase`.
export const supabaseBrowser = createBrowserClient(url, anonKey);
