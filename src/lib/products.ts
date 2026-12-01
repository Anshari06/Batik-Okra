import { cache } from "react";
import { supabase } from "./supabase";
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
