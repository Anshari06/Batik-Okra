"use client";

import { useState } from "react";
import Link from "next/link";
import { PackageOpen, Plus } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { KATEGORI_OPTIONS, formatRupiah } from "@/lib/constants";
import { supabaseBrowser } from "@/lib/supabase-browser";
import type { Product } from "@/lib/types";

const labelKategori = (kategori: string) =>
  KATEGORI_OPTIONS.find((o) => o.value === kategori)?.label ?? kategori;

export default function ProdukClient({ products }: { products: Product[] }) {
  const [daftar, setDaftar] = useState(products);
  const [target, setTarget] = useState<Product | null>(null);
  const [proses, setProses] = useState(false);
  const [error, setError] = useState("");

  async function ubahStatus() {
    if (!target) return;

    const baru = target.status === "TERSEDIA" ? "TERJUAL" : "TERSEDIA";
    setProses(true);
    setError("");

    // .select() wajib: kalau RLS menolak, Supabase balas sukses tanpa baris
    const { data, error } = await supabaseBrowser
      .from("products")
      .update({ status: baru })
      .eq("kode", target.kode)
      .select("kode");

    setProses(false);
    setTarget(null);

    if (error || !data?.length) {
      setError("Gagal mengubah status. Pastikan Anda login sebagai admin.");
      return;
    }

    setDaftar((list) =>
      list.map((p) => (p.kode === target.kode ? { ...p, status: baru } : p))
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="text-[24px] font-bold tracking-[3px] text-black">KELOLA PRODUK</h1>
          <p className="text-[14px] text-[#8a8a8a]">
            {daftar.length} produk. Produk terjual tetap tampil di katalog.
          </p>
        </div>
        <Link
          href="/admin/produk/baru"
          className="flex items-center gap-2 rounded-[2px] bg-black px-6 py-[12px] text-[11px] font-semibold tracking-[2px] text-white"
        >
          <Plus size={14} />
          TAMBAH PRODUK
        </Link>
      </div>

      {error ? (
        <p className="rounded-[2px] bg-[#fdecea] px-4 py-3 text-[13px] text-[#c62828]">{error}</p>
      ) : null}

      {daftar.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-4 rounded-[3px] bg-white py-20 text-center">
          <PackageOpen size={48} strokeWidth={1} className="text-[#e0e0e0]" />
          <p className="text-[16px] font-semibold text-black">Belum ada produk.</p>
          <p className="max-w-[320px] text-[13px] leading-[1.5] text-[#8a8a8a]">
            Tambahkan motif pertama lewat tombol Tambah Produk.
          </p>
        </div>
      ) : (
        <div className="flex flex-col divide-y divide-[#e0e0e0] rounded-[3px] bg-white">
          {daftar.map((produk) => (
            <div
              key={produk.kode}
              className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- URL Storage, next/image belum dikonfigurasi */}
              <img
                src={produk.image_url ?? "/assets/logomark.svg"}
                alt={produk.nama}
                className="h-16 w-16 shrink-0 rounded-[2px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[15px] font-semibold text-black">{produk.nama}</p>
                <p className="text-[12px] text-[#8a8a8a]">
                  {produk.kode} · {labelKategori(produk.kategori)} ·{" "}
                  {formatRupiah(produk.harga)}
                </p>
              </div>
              <div className="flex items-center gap-4">
                <StatusBadge status={produk.status} />
                <button
                  type="button"
                  onClick={() => setTarget(produk)}
                  className="rounded-[2px] border border-[#e0e0e0] px-4 py-[10px] text-[10px] font-semibold tracking-[1px] text-black hover:border-black"
                >
                  {produk.status === "TERSEDIA" ? "TANDAI TERJUAL" : "TANDAI TERSEDIA"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {target ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="judul-konfirmasi"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
        >
          <div className="flex w-full max-w-[400px] flex-col gap-5 rounded-[3px] bg-white p-6">
            <p id="judul-konfirmasi" className="text-[16px] font-semibold text-black">
              Ubah status produk?
            </p>
            <p className="text-[14px] leading-[1.5] text-[#555]">
              Motif <strong>{target.nama}</strong> akan ditandai{" "}
              <strong>{target.status === "TERSEDIA" ? "TERJUAL" : "TERSEDIA"}</strong>.
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setTarget(null)}
                className="rounded-[2px] border border-[#e0e0e0] px-5 py-[10px] text-[11px] font-semibold tracking-[2px] text-black"
              >
                BATAL
              </button>
              <button
                type="button"
                onClick={ubahStatus}
                disabled={proses}
                className="rounded-[2px] bg-black px-5 py-[10px] text-[11px] font-semibold tracking-[2px] text-white disabled:opacity-60"
              >
                {proses ? "MENYIMPAN..." : "YA, UBAH"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
