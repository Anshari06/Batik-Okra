"use client";

import { useState } from "react";
import Link from "next/link";
import { Package, Plus } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import { formatRupiah } from "@/lib/constants";
import { supabaseBrowser } from "@/lib/supabase-browser";
import type { Product } from "@/lib/types";

const PAGE_SIZE = 10;

// Frame Figma 829:1478 (isi) & 829:1593 (empty state)
export default function ProdukClient({ products }: { products: Product[] }) {
  const [daftar, setDaftar] = useState(products);
  const [halaman, setHalaman] = useState(1);
  const [target, setTarget] = useState<Product | null>(null);
  const [proses, setProses] = useState(false);
  const [error, setError] = useState("");

  const totalHalaman = Math.max(1, Math.ceil(daftar.length / PAGE_SIZE));
  const mulai = (halaman - 1) * PAGE_SIZE;
  const tampil = daftar.slice(mulai, mulai + PAGE_SIZE);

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

  if (daftar.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-5 py-24">
        <Package size={48} strokeWidth={1} className="text-[#c4c4c4]" />
        <p className="text-[20px] font-semibold text-black">Belum ada produk.</p>
        <Link
          href="/admin/produk/baru"
          className="flex items-center gap-2 rounded-[2px] bg-black px-6 py-3 text-[11px] font-semibold tracking-[2px] text-white"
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
        <h1 className="text-[28px] font-bold tracking-[2px] text-black">Kelola Produk</h1>
        <Link
          href="/admin/produk/baru"
          className="flex items-center gap-2 whitespace-nowrap rounded-[2px] bg-black px-5 py-3 text-[11px] font-semibold tracking-[2px] text-white"
        >
          <Plus size={16} />
          TAMBAH PRODUK
        </Link>
      </div>

      {error ? (
        <p className="rounded-[2px] bg-[#fdecea] px-4 py-3 text-[13px] text-[#c62828]">{error}</p>
      ) : null}

      {/* Mobile: kartu; desktop: tabel (frame 829:1478) */}
      <div className="flex flex-col divide-y divide-[#f2f2f2] rounded-[3px] bg-white sm:hidden">
        {tampil.map((produk) => (
          <div key={produk.kode} className="flex flex-col gap-3 p-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element -- URL Storage */}
              <img
                src={produk.image_url ?? "/assets/logomark.svg"}
                alt={produk.nama}
                className="h-12 w-12 shrink-0 rounded-[3px] object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[14px] font-medium text-black">{produk.nama}</p>
                <p className="truncate text-[12px] text-[#8a8a8a]">{produk.kode}</p>
              </div>
              <StatusBadge status={produk.status} />
            </div>
            <div className="flex items-center justify-between gap-3">
              <p className="text-[13px] font-semibold text-black">{formatRupiah(produk.harga)}</p>
              <button
                type="button"
                onClick={() => setTarget(produk)}
                className="whitespace-nowrap rounded-[2px] bg-black px-3 py-[6px] text-[11px] text-white"
              >
                {produk.status === "TERSEDIA" ? "Tandai Terjual" : "Tandai Tersedia"}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto rounded-[3px] sm:block">
        <div className="min-w-[760px]">
          <div className="flex items-center bg-[#f2f2f2] px-4 py-3 text-[11px] font-semibold tracking-[1px] text-[#8a8a8a]">
            <p className="w-[60px]">Foto</p>
            <p className="w-[100px]">Kode</p>
            <p className="w-[150px]">Nama Motif</p>
            <p className="w-[150px]">Harga</p>
            <p className="w-[120px]">Status</p>
            <p className="w-[180px]">Aksi</p>
          </div>

          {tampil.map((produk) => (
            <div key={produk.kode} className="flex items-center px-4 py-[10px]">
              <div className="w-[60px]">
                {/* eslint-disable-next-line @next/next/no-img-element -- URL Storage */}
                <img
                  src={produk.image_url ?? "/assets/logomark.svg"}
                  alt={produk.nama}
                  className="h-10 w-10 rounded-[3px] object-cover"
                />
              </div>
              <p className="w-[100px] truncate pr-4 text-[13px] text-[#333]">{produk.kode}</p>
              <p className="w-[150px] truncate pr-4 text-[13px] font-medium text-black">
                {produk.nama}
              </p>
              <p className="w-[150px] pr-4 text-[13px] font-semibold text-black">
                {formatRupiah(produk.harga)}
              </p>
              <div className="w-[120px] pr-4">
                <StatusBadge status={produk.status} />
              </div>
              <div className="w-[180px]">
                <button
                  type="button"
                  onClick={() => setTarget(produk)}
                  className="rounded-[2px] bg-black px-[10px] py-1 text-[11px] text-white"
                >
                  {produk.status === "TERSEDIA" ? "Tandai Terjual" : "Tandai Tersedia"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {totalHalaman > 1 ? (
        <div className="flex items-center justify-center gap-1">
          <button
            type="button"
            onClick={() => setHalaman((h) => Math.max(1, h - 1))}
            disabled={halaman === 1}
            className="flex h-9 w-9 items-center justify-center rounded-[2px] bg-white text-[13px] text-[#333] disabled:opacity-40"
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
                nomor === halaman ? "bg-black font-bold text-white" : "bg-white text-[#333]"
              }`}
            >
              {nomor}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setHalaman((h) => Math.min(totalHalaman, h + 1))}
            disabled={halaman === totalHalaman}
            className="flex h-9 w-9 items-center justify-center rounded-[2px] bg-white text-[13px] text-[#333] disabled:opacity-40"
          >
            {">"}
          </button>
        </div>
      ) : null}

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
