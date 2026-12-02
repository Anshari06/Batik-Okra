"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ImagePlus, Sparkles } from "lucide-react";
import { ASAL_OPTIONS, KATEGORI_OPTIONS, WARNA_OPTIONS } from "@/lib/constants";
import { supabaseBrowser } from "@/lib/supabase-browser";
import type { Product } from "@/lib/types";

type HasilAI = {
  deskripsi?: string;
  motif?: string;
  warna?: string[];
  pola?: string;
  keyakinan?: number;
  perlu_ditinjau?: boolean;
  fallback?: boolean;
  message?: string;
};

const INPUT =
  "rounded-[2px] border border-[#e0e0e0] bg-white px-4 py-[10px] text-[14px] text-black outline-none focus:border-black";
const LABEL = "text-[11px] font-semibold tracking-[1.5px] text-[#8a8a8a]";

const slug = (teks: string) =>
  teks
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

// Dipakai halaman tambah (produk kosong) dan edit (produk terisi).
export default function ProdukForm({ produk }: { produk?: Product }) {
  const router = useRouter();
  const edit = Boolean(produk);

  const [berkas, setBerkas] = useState<File | null>(null);
  const [pratinjau, setPratinjau] = useState(produk?.image_url ?? "");
  const [nama, setNama] = useState(produk?.nama ?? "");
  const [harga, setHarga] = useState(produk ? String(produk.harga) : "");
  const [kategori, setKategori] = useState(produk?.kategori ?? "");
  const [warna, setWarna] = useState<string[]>(produk?.warna ?? []);
  const [asal, setAsal] = useState(produk?.asal ?? "");
  const [pola, setPola] = useState(produk?.pola ?? "");
  const [deskripsi, setDeskripsi] = useState(produk?.deskripsi ?? "");

  const [aiProses, setAiProses] = useState(false);
  const [aiPesan, setAiPesan] = useState("");
  const [simpan, setSimpan] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      if (pratinjau.startsWith("blob:")) URL.revokeObjectURL(pratinjau);
    };
  }, [pratinjau]);

  async function deteksiAI(foto: File) {
    setAiProses(true);
    setAiPesan("");

    try {
      const {
        data: { session },
      } = await supabaseBrowser.auth.getSession();

      const body = new FormData();
      body.append("foto", foto);

      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/ai-describe`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${
              session?.access_token ?? process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
            }`,
          },
          body,
        }
      );

      const hasil = (await res.json()) as HasilAI;

      if (!res.ok) throw new Error(hasil.message ?? "Deteksi AI gagal.");

      if (hasil.fallback) {
        setAiPesan(hasil.message ?? "Deteksi AI gagal. Silakan isi deskripsi manual.");
        return;
      }

      setDeskripsi(hasil.deskripsi ?? "");
      setPola(hasil.pola ?? "");
      if (KATEGORI_OPTIONS.some((o) => o.value === hasil.motif)) setKategori(hasil.motif ?? "");
      setWarna(
        WARNA_OPTIONS.filter((o) =>
          (hasil.warna ?? []).some((w) => w.toLowerCase().includes(o.value))
        ).map((o) => o.value)
      );
      setAiPesan(
        hasil.perlu_ditinjau
          ? "AI kurang yakin dengan motifnya. Mohon periksa kategori dan deskripsi."
          : "Deskripsi terisi otomatis. Silakan edit bila perlu."
      );
    } catch (err) {
      setAiPesan(
        err instanceof Error
          ? `${err.message} Silakan isi deskripsi manual.`
          : "Deteksi AI gagal. Silakan isi deskripsi manual."
      );
    } finally {
      setAiProses(false);
    }
  }

  function pilihFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const foto = e.target.files?.[0];
    if (!foto) return;
    setBerkas(foto);
    setPratinjau(URL.createObjectURL(foto));
    void deteksiAI(foto);
  }

  function toggleWarna(nilai: string) {
    setWarna((list) =>
      list.includes(nilai) ? list.filter((w) => w !== nilai) : [...list, nilai]
    );
  }

  async function simpanProduk(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!berkas && !edit) {
      setError("Foto produk wajib diisi.");
      return;
    }

    const kode = slug(nama);
    if (!kode) {
      setError("Nama motif tidak valid untuk dijadikan kode produk.");
      return;
    }

    setSimpan(true);

    try {
      const {
        data: { session },
      } = await supabaseBrowser.auth.getSession();
      if (!session) throw new Error("Sesi login tidak ditemukan. Silakan login ulang sebagai admin.");

      let imageUrl = produk?.image_url ?? null;

      if (berkas) {
        const ekstensi = berkas.name.split(".").pop()?.toLowerCase() || "jpg";
        const path = `${kode}-${Date.now()}.${ekstensi}`;

        const { error: uploadError } = await supabaseBrowser.storage
          .from("produk")
          .upload(path, berkas, { contentType: berkas.type });
        if (uploadError) throw new Error(`Upload foto gagal: ${uploadError.message}`);

        imageUrl = supabaseBrowser.storage.from("produk").getPublicUrl(path).data.publicUrl;
      }

      const isi = {
        nama: nama.trim(),
        kategori,
        warna,
        pola: pola || null,
        asal: asal || null,
        harga: Number(harga),
        deskripsi: deskripsi || null,
        image_url: imageUrl,
      };

      const { error: simpanError } = edit
        ? await supabaseBrowser.from("products").update(isi).eq("kode", produk!.kode).select("kode")
        : await supabaseBrowser
            .from("products")
            .insert({ ...isi, kode, status: "TERSEDIA" })
            .select("kode");

      // .select() wajib: kalau RLS menolak, Supabase balas sukses tanpa baris
      if (simpanError) {
        throw new Error(
          simpanError.code === "23505"
            ? "Nama motif sudah dipakai (kode produk sama). Ubah sedikit namanya."
            : `Gagal menyimpan produk: ${simpanError.message}`
        );
      }

      router.push("/admin/produk");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan.");
      setSimpan(false);
    }
  }

  return (
    <form onSubmit={simpanProduk} className="flex max-w-[720px] flex-col gap-6">
      <div className="flex flex-col gap-1">
        <Link href="/admin/produk" className="text-[12px] text-[#8a8a8a] hover:text-black">
          ← Kelola Produk
        </Link>
        <h1 className="text-[24px] font-bold tracking-[1px] text-black">
          {edit ? "Ubah Produk" : "Tambah Produk"}
        </h1>
        <p className="text-[13px] text-[#6b6b6b]">
          {edit
            ? "Perubahan langsung tampil di katalog publik."
            : "Unggah foto, isi nama dan harga. Deskripsi diisi otomatis oleh AI lalu bisa diedit."}
        </p>
      </div>

      <div className="flex flex-col gap-6 border border-[#e5e5e5] bg-white p-6">
        <div className="flex flex-col gap-3">
          <p className={LABEL}>FOTO PRODUK</p>
          <div className="flex flex-wrap items-center gap-5">
            <div className="flex h-[120px] w-[120px] items-center justify-center overflow-hidden rounded-[2px] border border-dashed border-[#e0e0e0] bg-[#f7f7f7]">
              {pratinjau ? (
                // eslint-disable-next-line @next/next/no-img-element -- blob lokal / URL Storage
                <img src={pratinjau} alt="Pratinjau foto" className="h-full w-full object-cover" />
              ) : (
                <ImagePlus size={28} className="text-[#c4c4c4]" />
              )}
            </div>
            <div className="flex flex-col gap-2">
              <input
                id="foto-produk"
                type="file"
                accept="image/*"
                onChange={pilihFoto}
                className="sr-only"
              />
              <label
                htmlFor="foto-produk"
                className="w-fit cursor-pointer rounded-[2px] border border-[#e0e0e0] bg-white px-4 py-2 text-[11px] font-semibold tracking-[1px] text-black hover:border-black"
              >
                {edit ? "GANTI FOTO" : "PILIH FOTO"}
              </label>
              <p className="max-w-[240px] truncate text-[12px] text-[#8a8a8a]">
                {berkas?.name ?? (edit ? "Pakai foto yang sudah ada" : "Belum ada file dipilih")}
              </p>
              <p className="text-[12px] text-[#8a8a8a]">JPG/PNG, maksimal 5MB.</p>
            </div>
          </div>

          {aiProses ? (
            <p className="flex items-center gap-2 text-[13px] text-[#333]">
              <Sparkles size={14} />
              AI sedang membaca foto… (maksimal 10 detik)
            </p>
          ) : aiPesan ? (
            <p className="text-[13px] text-[#555]">{aiPesan}</p>
          ) : null}
        </div>

        <label className="flex flex-col gap-2">
          <span className={LABEL}>NAMA MOTIF</span>
          <input
            required
            value={nama}
            onChange={(e) => setNama(e.target.value)}
            placeholder="Contoh: Parang Okra"
            className={INPUT}
          />
          <span className="text-[12px] text-[#8a8a8a]">
            URL produk: /produk/{edit ? produk!.kode : slug(nama) || "…"}
          </span>
        </label>

        <label className="flex flex-col gap-2">
          <span className={LABEL}>HARGA (RUPIAH)</span>
          <input
            required
            type="number"
            min={1}
            step={1}
            value={harga}
            onChange={(e) => setHarga(e.target.value)}
            placeholder="250000"
            className={INPUT}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className={LABEL}>KATEGORI</span>
          <select
            required
            value={kategori}
            onChange={(e) => setKategori(e.target.value)}
            className={INPUT}
          >
            <option value="">Pilih kategori…</option>
            {KATEGORI_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>

        <div className="flex flex-col gap-2">
          <p className={LABEL}>WARNA</p>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {WARNA_OPTIONS.map((o) => (
              <label key={o.value} className="flex items-center gap-2 text-[13px] text-[#333]">
                <input
                  type="checkbox"
                  checked={warna.includes(o.value)}
                  onChange={() => toggleWarna(o.value)}
                  className="h-4 w-4 accent-black"
                />
                <span
                  className="h-3 w-3 rounded-full border border-[#e0e0e0]"
                  style={{ backgroundColor: o.hex }}
                />
                {o.value}
              </label>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className={LABEL}>ASAL</span>
            <select value={asal} onChange={(e) => setAsal(e.target.value)} className={INPUT}>
              <option value="">Pilih asal…</option>
              {ASAL_OPTIONS.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-2">
            <span className={LABEL}>POLA</span>
            <input
              value={pola}
              onChange={(e) => setPola(e.target.value)}
              placeholder="Geometris / Organik"
              className={INPUT}
            />
          </label>
        </div>

        <label className="flex flex-col gap-2">
          <span className={LABEL}>DESKRIPSI</span>
          <textarea
            rows={5}
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            placeholder="Deskripsi terisi otomatis setelah foto diunggah. Bisa juga diisi manual."
            className={`${INPUT} resize-y leading-[1.5]`}
          />
        </label>
      </div>

      {error ? (
        <p className="rounded-[2px] bg-[#fdecea] px-4 py-3 text-[13px] text-[#c62828]">{error}</p>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={simpan || aiProses}
          className="rounded-[2px] bg-black px-7 py-[12px] text-[11px] font-semibold tracking-[1.5px] text-white disabled:opacity-60"
        >
          {simpan ? "MENYIMPAN..." : edit ? "SIMPAN PERUBAHAN" : "SIMPAN PRODUK"}
        </button>
        <Link
          href="/admin/produk"
          className="rounded-[2px] border border-[#e0e0e0] bg-white px-7 py-[12px] text-[11px] font-semibold tracking-[1.5px] text-black hover:border-black"
        >
          BATAL
        </Link>
      </div>
      <p className="text-[12px] text-[#8a8a8a]">
        {edit
          ? "Status TERSEDIA/TERJUAL diubah dari tabel Kelola Produk."
          : "Produk baru otomatis berstatus TERSEDIA dan langsung tampil di katalog."}
      </p>
    </form>
  );
}
