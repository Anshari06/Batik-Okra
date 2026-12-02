"use client";

import { useState } from "react";
import Link from "next/link";
import { Package, Plus, Search, Pencil, Trash2 } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { formatRupiah } from "@/lib/constants";
import { supabaseBrowser } from "@/lib/supabase-browser";
import type { Product } from "@/lib/types";

const PAGE_SIZE = 10;

type Aksi = { jenis: "status" | "hapus"; produk: Product };

export default function ProdukClient({ products }: { products: Product[] }) {
  const [daftar, setDaftar] = useState(products);
  const [cari, setCari] = useState("");
  const [halaman, setHalaman] = useState(1);
  const [aksi, setAksi] = useState<Aksi | null>(null);
  const [proses, setProses] = useState(false);
  const [error, setError] = useState("");

  const q = cari.trim().toLowerCase();
  const hasil = q
    ? daftar.filter(
        (p) => p.nama.toLowerCase().includes(q) || p.kode.toLowerCase().includes(q)
      )
    : daftar;

  const totalHalaman = Math.max(1, Math.ceil(hasil.length / PAGE_SIZE));
  const tampil = hasil.slice((halaman - 1) * PAGE_SIZE, halaman * PAGE_SIZE);

  function cariBaru(nilai: string) {
    setCari(nilai);
    setHalaman(1);
  }

  async function jalankan() {
    if (!aksi) return;
    setProses(true);
    setError("");

    // .select() wajib: kalau RLS menolak, Supabase balas sukses tanpa baris
    const { data, error } =
      aksi.jenis === "status"
        ? await supabaseBrowser
            .from("products")
            .update({ status: aksi.produk.status === "TERSEDIA" ? "TERJUAL" : "TERSEDIA" })
            .eq("kode", aksi.produk.kode)
            .select("kode")
        : await supabaseBrowser.from("products").delete().eq("kode", aksi.produk.kode).select("kode");

    setProses(false);
    const selesai = aksi;
    setAksi(null);

    if (error || !data?.length) {
      setError(
        selesai.jenis === "hapus"
          ? "Gagal menghapus produk. Pastikan Anda login sebagai admin."
          : "Gagal mengubah status. Pastikan Anda login sebagai admin."
      );
      return;
    }

    if (selesai.jenis === "hapus") {
      setDaftar((list) => list.filter((p) => p.kode !== selesai.produk.kode));
      setHalaman((h) => Math.min(h, Math.max(1, Math.ceil((hasil.length - 1) / PAGE_SIZE))));
    } else {
      const baru = selesai.produk.status === "TERSEDIA" ? "TERJUAL" : "TERSEDIA";
      setDaftar((list) =>
        list.map((p) => (p.kode === selesai.produk.kode ? { ...p, status: baru } : p))
      );
    }
  }

  if (daftar.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 border border-dashed border-[#dcdcdc] bg-white py-24">
        <Package size={40} strokeWidth={1} className="text-[#c4c4c4]" />
        <p className="text-[16px] font-semibold text-black">Belum ada produk.</p>
        <Link
          href="/admin/produk/baru"
          className="flex items-center gap-2 rounded-[2px] bg-black px-6 py-3 text-[11px] font-semibold tracking-[1.5px] text-white"
        >
          <Plus size={16} />
          TAMBAH PRODUK
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-[24px] font-bold tracking-[-0.2px] text-black">Kelola Produk</h1>
          <p className="mt-1 text-[13px] text-[#6b6b6b]">
            {daftar.length} motif terdaftar · {daftar.filter((p) => p.status === "TERSEDIA").length}{" "}
            tersedia
          </p>
        </div>
        <Link
          href="/admin/produk/baru"
          className="flex items-center gap-2 whitespace-nowrap rounded-[2px] bg-black px-5 py-3 text-[11px] font-semibold tracking-[1.5px] text-white hover:bg-[#242424]"
        >
          <Plus size={15} />
          TAMBAH PRODUK
        </Link>
      </div>

      <div className="relative">
        <Search
          size={15}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9a9a9a]"
        />
        <input
          type="search"
          value={cari}
          onChange={(e) => cariBaru(e.target.value)}
          placeholder="Cari nama motif atau kode…"
          className="w-full rounded-[2px] border border-[#e0e0e0] bg-white py-[10px] pl-9 pr-4 text-[13px] text-black outline-none focus:border-black sm:max-w-[320px]"
        />
      </div>

      {error ? (
        <p className="rounded-[2px] bg-[#fdecea] px-4 py-3 text-[13px] text-[#c62828]">{error}</p>
      ) : null}

      {tampil.length === 0 ? (
        <p className="border border-dashed border-[#dcdcdc] bg-white px-6 py-14 text-center text-[14px] text-[#6b6b6b]">
          Tidak ada produk yang cocok dengan “{cari}”.
        </p>
      ) : (
        <>
          {/* Mobile: kartu */}
          <div className="flex flex-col divide-y divide-[#ededed] border border-[#e5e5e5] bg-white sm:hidden">
            {tampil.map((produk) => (
              <div key={produk.kode} className="flex flex-col gap-3 p-4">
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element -- URL Storage */}
                  <img
                    src={produk.image_url ?? "/assets/logomark.svg"}
                    alt={produk.nama}
                    className="h-12 w-12 shrink-0 rounded-[2px] object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium text-black">{produk.nama}</p>
                    <p className="truncate text-[12px] text-[#8a8a8a]">{produk.kode}</p>
                  </div>
                  <StatusBadge status={produk.status} />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[13px] font-semibold tabular-nums text-black">
                    {formatRupiah(produk.harga)}
                  </p>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setAksi({ jenis: "status", produk })}
                      className="whitespace-nowrap rounded-[2px] bg-black px-3 py-[6px] text-[11px] text-white"
                    >
                      {produk.status === "TERSEDIA" ? "Tandai Terjual" : "Tandai Tersedia"}
                    </button>
                    <Link
                      href={`/admin/produk/${produk.kode}/edit`}
                      aria-label={`Ubah ${produk.nama}`}
                      className="rounded-[2px] border border-[#e0e0e0] p-[6px] text-[#333] hover:border-black"
                    >
                      <Pencil size={13} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setAksi({ jenis: "hapus", produk })}
                      aria-label={`Hapus ${produk.nama}`}
                      className="rounded-[2px] border border-[#e0e0e0] p-[6px] text-[#c62828] hover:border-[#c62828]"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop: tabel */}
          <div className="hidden overflow-x-auto border border-[#e5e5e5] bg-white sm:block">
            <div className="min-w-[780px]">
              <div className="flex items-center border-b border-[#e5e5e5] bg-[#fafafa] px-4 py-3 text-[11px] font-semibold tracking-[0.5px] text-[#8a8a8a]">
                <p className="w-[60px]">Foto</p>
                <p className="w-[130px]">Kode</p>
                <p className="w-[180px]">Nama Motif</p>
                <p className="w-[130px]">Harga</p>
                <p className="w-[100px]">Status</p>
                <p className="flex-1">Aksi</p>
              </div>

              {tampil.map((produk) => (
                <div
                  key={produk.kode}
                  className="flex items-center border-b border-[#f2f2f2] px-4 py-[10px] last:border-b-0 hover:bg-[#fafafa]"
                >
                  <div className="w-[60px]">
                    {/* eslint-disable-next-line @next/next/no-img-element -- URL Storage */}
                    <img
                      src={produk.image_url ?? "/assets/logomark.svg"}
                      alt={produk.nama}
                      className="h-10 w-10 rounded-[2px] object-cover"
                    />
                  </div>
                  <p className="w-[130px] truncate pr-4 text-[12px] text-[#6b6b6b]">{produk.kode}</p>
                  <p className="w-[180px] truncate pr-4 text-[13px] font-medium text-black">
                    {produk.nama}
                  </p>
                  <p className="w-[130px] pr-4 text-[13px] font-semibold tabular-nums text-black">
                    {formatRupiah(produk.harga)}
                  </p>
                  <div className="w-[100px] pr-4">
                    <StatusBadge status={produk.status} />
                  </div>
                  <div className="flex flex-1 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setAksi({ jenis: "status", produk })}
                      className="rounded-[2px] bg-black px-3 py-1 text-[11px] text-white hover:bg-[#242424]"
                    >
                      {produk.status === "TERSEDIA" ? "Tandai Terjual" : "Tandai Tersedia"}
                    </button>
                    <Link
                      href={`/admin/produk/${produk.kode}/edit`}
                      aria-label={`Ubah ${produk.nama}`}
                      className="rounded-[2px] border border-[#e0e0e0] p-[5px] text-[#333] hover:border-black"
                    >
                      <Pencil size={13} />
                    </Link>
                    <button
                      type="button"
                      onClick={() => setAksi({ jenis: "hapus", produk })}
                      aria-label={`Hapus ${produk.nama}`}
                      className="rounded-[2px] border border-[#e0e0e0] p-[5px] text-[#c62828] hover:border-[#c62828]"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {totalHalaman > 1 ? (
        <div className="flex items-center justify-center gap-1">
          <button
            type="button"
            onClick={() => setHalaman((h) => Math.max(1, h - 1))}
            disabled={halaman === 1}
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#e0e0e0] bg-white text-[13px] text-[#333] disabled:opacity-40"
          >
            {"<"}
          </button>
          {Array.from({ length: totalHalaman }, (_, i) => i + 1).map((nomor) => (
            <button
              key={nomor}
              type="button"
              onClick={() => setHalaman(nomor)}
              aria-current={nomor === halaman ? "page" : undefined}
              className={`flex h-9 w-9 items-center justify-center rounded-[2px] text-[13px] ${
                nomor === halaman
                  ? "bg-black font-bold text-white"
                  : "border border-[#e0e0e0] bg-white text-[#333]"
              }`}
            >
              {nomor}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setHalaman((h) => Math.min(totalHalaman, h + 1))}
            disabled={halaman === totalHalaman}
            className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#e0e0e0] bg-white text-[13px] text-[#333] disabled:opacity-40"
          >
            {">"}
          </button>
        </div>
      ) : null}

      {aksi ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="judul-konfirmasi"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6"
        >
          <div className="flex w-full max-w-[420px] flex-col gap-5 border border-[#e5e5e5] bg-white p-6">
            <p id="judul-konfirmasi" className="text-[16px] font-semibold text-black">
              {aksi.jenis === "hapus" ? "Hapus produk ini?" : "Ubah status produk?"}
            </p>
            <p className="text-[13px] leading-[1.6] text-[#555]">
              {aksi.jenis === "hapus" ? (
                <>
                  Motif <strong>{aksi.produk.nama}</strong> akan dihapus permanen dari katalog.
                  Foto produk di Storage tidak ikut terhapus.
                </>
              ) : (
                <>
                  Motif <strong>{aksi.produk.nama}</strong> akan ditandai{" "}
                  <strong>{aksi.produk.status === "TERSEDIA" ? "TERJUAL" : "TERSEDIA"}</strong>.
                </>
              )}
            </p>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setAksi(null)}
                className="rounded-[2px] border border-[#e0e0e0] px-5 py-[10px] text-[11px] font-semibold tracking-[1.5px] text-black"
              >
                BATAL
              </button>
              <button
                type="button"
                onClick={jalankan}
                disabled={proses}
                className={`rounded-[2px] px-5 py-[10px] text-[11px] font-semibold tracking-[1.5px] text-white disabled:opacity-60 ${
                  aksi.jenis === "hapus" ? "bg-[#c62828]" : "bg-black"
                }`}
              >
                {proses ? "MEMPROSES..." : aksi.jenis === "hapus" ? "YA, HAPUS" : "YA, UBAH"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
