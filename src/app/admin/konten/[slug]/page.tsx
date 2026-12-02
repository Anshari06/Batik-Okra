import Link from "next/link";
import { ALAMAT, JAM_BUKA, WHATSAPP_ADMIN_DISPLAY, WHATSAPP_ADMIN_2_DISPLAY } from "@/lib/constants";
import FeatureBadge from "@/components/admin/FeatureBadge";

export const dynamic = "force-dynamic";

// UI siap, backend konten belum ada: nilai di bawah dibaca dari constants.ts.
// Nanti cukup ganti sumber nilai + aktifkan tombol simpan.
const HALAMAN = {
  beranda: {
    judul: "Beranda",
    deskripsi: "Teks utama yang dilihat pengunjung pertama kali.",
    field: [
      { label: "Judul hero", nilai: "Batik Okra — Satu Motif, Satu Karya" },
      { label: "Subjudul hero", nilai: "Koleksi batik eksklusif Kampung Batik Okra Surabaya." },
    ],
  },
  kunjungi: {
    judul: "Kunjungi",
    deskripsi: "Informasi lokasi, jam buka, dan kontak pengrajin.",
    field: [
      { label: "Alamat", nilai: ALAMAT },
      { label: "Jam buka", nilai: JAM_BUKA.join("\n") },
      { label: "WhatsApp tombol", nilai: WHATSAPP_ADMIN_DISPLAY },
      { label: "WhatsApp tampil", nilai: WHATSAPP_ADMIN_2_DISPLAY },
    ],
  },
} as const;

export default function KontenPage({ params }: { params: { slug: string } }) {
  const halaman = HALAMAN[params.slug as keyof typeof HALAMAN];
  if (!halaman) {
    return (
      <div className="border border-[#e5e5e5] bg-white p-8">
        <p className="text-[14px] text-[#6b6b6b]">Halaman tidak dikenal.</p>
        <Link href="/admin" className="mt-3 inline-block text-[13px] underline">
          Kembali ke dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="flex max-w-[720px] flex-col gap-6">
      <div className="flex flex-col gap-2">
        <Link href="/admin" className="text-[12px] text-[#8a8a8a] hover:text-black">
          ← Dashboard
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="text-[24px] font-bold tracking-[-0.2px] text-black">{halaman.judul}</h1>
          <FeatureBadge state="NEXT_UPDATE" />
        </div>
        <p className="text-[13px] text-[#6b6b6b]">
          {halaman.deskripsi} Penyuntingan dari admin belum aktif, jadi isinya masih dikunci.
        </p>
      </div>

      <fieldset disabled className="flex flex-col gap-5 border border-[#e5e5e5] bg-white p-6">
        {halaman.field.map((f) => (
          <label key={f.label} className="flex flex-col gap-2">
            <span className="text-[11px] font-semibold tracking-[1.5px] text-[#8a8a8a]">
              {f.label.toUpperCase()}
            </span>
            <div className="whitespace-pre-line rounded-[2px] border border-[#e5e5e5] bg-[#fafafa] px-4 py-[10px] text-[13px] leading-[1.6] text-[#555]">
              {f.nilai}
            </div>
          </label>
        ))}
        <div className="flex items-center gap-3 border-t border-[#ededed] pt-4">
          <button
            type="button"
            className="cursor-not-allowed rounded-[2px] bg-[#dcdcdc] px-6 py-[11px] text-[11px] font-semibold tracking-[1.5px] text-[#8a8a8a]"
          >
            SIMPAN PERUBAHAN
          </button>
          <p className="text-[12px] text-[#8a8a8a]">
            Butuh tabel konten di database. Belum termasuk backend saat ini.
          </p>
        </div>
      </fieldset>

      <p className="text-[12px] leading-[1.6] text-[#8a8a8a]">
        Sementara ini ubah nilai tersebut di <code className="text-[#333]">src/lib/constants.ts</code>{" "}
        lalu deploy ulang.
      </p>
    </div>
  );
}
