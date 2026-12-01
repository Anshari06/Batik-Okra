import { cache } from "react";
import { supabase } from "./supabase";
import type { ProductStatus } from "./constants";
import type { Product } from "./types";

const KOLOM =
  "id,kode,nama,kategori,warna,pola,asal,harga,status,deskripsi,image_url,created_at";

// Sumber data tunggal halaman publik. Query langsung (bukan fetch) jadi tidak
// di-cache Next; halaman yang memakainya dirender per request.
export async function getProducts(): Promise<Product[]> {
  const { data, error } = await supabase
    .from("products")
    .select(KOLOM)
    .order("created_at", { ascending: false });

  if (error) throw new Error(`Gagal memuat produk: ${error.message}`);
  return (data ?? []) as Product[];
}

// cache() supaya generateMetadata dan page tidak query dua kali di request yang sama
export const getProductByKode = cache(async (kode: string): Promise<Product | null> => {
  const { data, error } = await supabase
    .from("products")
    .select(KOLOM)
    .ilike("kode", kode)
    .maybeSingle();

  if (error) throw new Error(`Gagal memuat produk ${kode}: ${error.message}`);
  return (data as Product | null) ?? null;
});

// Produk mirip: kategori sama & masih TERSEDIA, maksimal 4 (Figma 829:550)
export async function getProdukMirip(produk: Product, batas = 4): Promise<Product[]> {
  const tersedia = (await getProducts()).filter(
    (p) => p.status === "TERSEDIA" && p.kode !== produk.kode
  );
  const sesama = tersedia.filter((p) => p.kategori === produk.kategori);
  const lainnya = tersedia.filter((p) => p.kategori !== produk.kategori);
  return [...sesama, ...lainnya].slice(0, batas);
}

// Step 10: statistik dashboard dari count query, bukan hardcode
export async function getStatistik() {
  const hitung = (status?: ProductStatus) => {
    const query = supabase.from("products").select("*", { count: "exact", head: true });
    return status ? query.eq("status", status) : query;
  };

  const [total, tersedia, terjual] = await Promise.all([
    hitung(),
    hitung("TERSEDIA"),
    hitung("TERJUAL"),
  ]);

  const angka = (hasil: typeof total) => {
    if (hasil.error) throw new Error(`Gagal menghitung produk: ${hasil.error.message}`);
    return hasil.count ?? 0;
  };

  return { total: angka(total), tersedia: angka(tersedia), terjual: angka(terjual) };
}
