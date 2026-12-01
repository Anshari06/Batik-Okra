"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Send, X } from "lucide-react";
import StatusBadge from "@/components/StatusBadge";
import TanyaButton from "@/components/TanyaButton";
import { formatRupiah, type ProductStatus } from "@/lib/constants";
import { supabaseBrowser } from "@/lib/supabase-browser";

type Rekomendasi = { kode: string; nama: string; link: string };
type Detail = {
  kode: string;
  nama: string;
  harga: number;
  status: ProductStatus;
  image_url: string | null;
};
type Pesan = { dari: "bot" | "user"; teks: string; rekomendasi?: Detail[] };

const SAMBUTAN =
  "Halo! Saya asisten Kampung Batik Okra. Saya dapat membantu menjawab pertanyaan seputar katalog, ketersediaan stok, dan motif batik.\n\nContoh: \"Apakah motif Parang masih tersedia?\"";

const CHIPS = ["Motif apa yang tersedia?", "Cara memesan", "Apakah Parang masih ada?"];

// Frame Figma 829:990 — panel chat + TanyaButton di halaman publik
export default function ChatWidget() {
  const [buka, setBuka] = useState(false);
  const [pesan, setPesan] = useState<Pesan[]>([{ dari: "bot", teks: SAMBUTAN }]);
  const [tanya, setTanya] = useState("");
  const [memuat, setMemuat] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const bawahRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!buka) return;
    inputRef.current?.focus();

    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBuka(false);
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [buka]);

  useEffect(() => {
    bawahRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [pesan, memuat, buka]);

  // Kontrak chatbot hanya mengirim {kode, nama, link}; detail kartu diambil dari tabel.
  async function lengkapi(daftar: Rekomendasi[]): Promise<Detail[]> {
    if (daftar.length === 0) return [];

    const { data } = await supabaseBrowser
      .from("products")
      .select("kode,nama,harga,status,image_url")
      .in("kode", daftar.map((r) => r.kode));

    return daftar.flatMap((r) => {
      const d = data?.find((x) => x.kode === r.kode);
      return d ? [{ ...d, kode: r.kode } as Detail] : [];
    });
  }

  async function kirim(teks: string) {
    const pertanyaan = teks.trim();
    if (!pertanyaan || memuat) return;

    setPesan((list) => [...list, { dari: "user", teks: pertanyaan }]);
    setTanya("");
    setMemuat(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_SUPABASE_URL}/functions/v1/chatbot`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ pertanyaan }),
        }
      );
      if (!res.ok) throw new Error("chatbot gagal");

      const hasil = (await res.json()) as {
        jawaban?: string;
        rekomendasi?: Rekomendasi[];
      };

      const rekomendasi = await lengkapi(hasil.rekomendasi ?? []);
      setPesan((list) => [
        ...list,
        {
          dari: "bot",
          teks: hasil.jawaban ?? "Maaf, saya belum bisa menjawab itu.",
          rekomendasi,
        },
      ]);
    } catch {
      setPesan((list) => [
        ...list,
        {
          dari: "bot",
          teks: "Maaf, terjadi kendala teknis. Silakan coba lagi sebentar lagi.",
        },
      ]);
    } finally {
      setMemuat(false);
    }
  }

  if (!buka) return <TanyaButton onClick={() => setBuka(true)} />;

  return (
    <>
      <div
        className="fixed inset-0 z-40 bg-black/20"
        onClick={() => setBuka(false)}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="judul-chat"
        className="fixed inset-x-3 bottom-3 z-50 flex h-[min(560px,85vh)] flex-col overflow-hidden rounded-[8px] bg-white sm:inset-x-auto sm:bottom-6 sm:right-6 sm:w-[360px]"
      >
        <div className="flex shrink-0 items-center justify-between bg-black px-4 py-[14px]">
          <p id="judul-chat" className="text-[13px] font-semibold text-white">
            Asisten Batik Okra
          </p>
          <button
            type="button"
            onClick={() => setBuka(false)}
            aria-label="Tutup chat"
            className="text-white"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
          {pesan.map((p, i) =>
            p.dari === "bot" ? (
              <div key={i} className="flex w-full flex-col gap-2">
                <div className="w-full max-w-[280px] bg-[#f2f2f2] p-3 text-[13px] leading-[1.5] whitespace-pre-wrap text-[#333]">
                  {p.teks}
                </div>

                {p.rekomendasi?.length ? (
                  <div className="flex w-full flex-col gap-[6px]">
                    {p.rekomendasi.map((r) => (
                      <Link
                        key={r.kode}
                        href={`/produk/${r.kode}`}
                        className="flex items-center gap-[10px] rounded-[4px] bg-white p-2 hover:bg-[#f7f7f7]"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element -- URL Storage */}
                        <img
                          src={r.image_url ?? "/assets/logomark.svg"}
                          alt=""
                          className="h-12 w-12 shrink-0 rounded-[3px] bg-[#d9d9de] object-cover"
                        />
                        <div className="flex min-w-0 flex-1 flex-col gap-[2px]">
                          <div className="flex items-center justify-between gap-2">
                            <p className="truncate text-[12px] font-semibold text-black">
                              {r.nama}
                            </p>
                            <StatusBadge status={r.status} />
                          </div>
                          <p className="text-[11px] font-bold text-black">
                            {formatRupiah(r.harga)}
                          </p>
                        </div>
                        <span aria-hidden="true" className="text-[#8a8a8a]">
                          ›
                        </span>
                      </Link>
                    ))}
                  </div>
                ) : null}

                {i === 0 ? (
                  <div className="flex flex-wrap gap-[6px]">
                    {CHIPS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => kirim(c)}
                        className="rounded-[14px] border border-[#e0e0e0] bg-white px-[10px] py-[6px] text-[11px] text-[#333] hover:border-black"
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : (
              <div key={i} className="flex justify-end">
                <div className="w-full max-w-[240px] bg-black p-3 text-[13px] leading-[1.4] text-white">
                  {p.teks}
                </div>
              </div>
            )
          )}

          {memuat ? (
            <div className="w-[180px] bg-[#f2f2f2] p-3 text-[13px] text-[#8a8a8a]">
              Asisten sedang mengetik…
            </div>
          ) : null}

          <div ref={bawahRef} />
        </div>

        <div className="flex shrink-0 flex-col gap-1 px-3 py-2">
          <p className="text-[10px] text-[#8a8a8a]">Jangan memasukkan data pribadi.</p>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              void kirim(tanya);
            }}
            className="flex items-center gap-2"
          >
            <input
              ref={inputRef}
              value={tanya}
              onChange={(e) => setTanya(e.target.value)}
              maxLength={500}
              placeholder="Tulis pertanyaan Anda..."
              aria-label="Pertanyaan untuk asisten"
              className="min-w-0 flex-1 rounded-[20px] bg-[#f2f2f2] px-3 py-[10px] text-[12px] text-black outline-none placeholder:text-[#8a8a8a]"
            />
            <button
              type="submit"
              disabled={memuat || !tanya.trim()}
              aria-label="Kirim pertanyaan"
              className="flex size-9 shrink-0 items-center justify-center rounded-[18px] bg-black text-white disabled:opacity-40"
            >
              <Send size={16} />
            </button>
          </form>

          <p className="text-right text-[10px] text-[#8a8a8a]">{tanya.length}/500</p>
        </div>
      </div>
    </>
  );
}
