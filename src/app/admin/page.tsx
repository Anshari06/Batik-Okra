import Link from "next/link";
import { CirclePlus, Package } from "lucide-react";
import { getStatistik } from "@/lib/products";

export const dynamic = "force-dynamic";

// Frame Figma 829:1433 — Admin Dashboard
const AKSI = [
  {
    href: "/admin/produk",
    Icon: Package,
    judul: "Kelola Produk",
    teks: "Lihat dan ubah status produk.",
  },
  {
    href: "/admin/produk/baru",
    Icon: CirclePlus,
    judul: "Tambah Produk",
    teks: "Unggah foto dan deskripsi AI.",
  },
];

function Stat({ label, nilai, redup }: { label: string; nilai: number; redup?: boolean }) {
  return (
    <div className="flex h-20 flex-1 items-center justify-center gap-2 rounded-[3px] bg-[#ededed]">
      <p className="text-[14px] text-[#8a8a8a]">{label}</p>
      <p className={`text-[24px] font-bold ${redup ? "text-[#8a8a8a]" : "text-black"}`}>
        {nilai}
      </p>
    </div>
  );
}

export default async function AdminPage() {
  const { total, tersedia, terjual } = await getStatistik();

  return (
    <div className="flex flex-col gap-8">
      <h1 className="text-[28px] font-bold tracking-[2px] text-black">Dashboard</h1>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {AKSI.map(({ href, Icon, judul, teks }) => (
          <div key={href} className="flex flex-col items-start gap-4 p-8">
            <Icon size={32} strokeWidth={1} className="text-black" />
            <p className="text-[18px] font-bold text-black">{judul}</p>
            <p className="text-[14px] text-[#8a8a8a]">{teks}</p>
            <Link
              href={href}
              className="rounded-[2px] bg-black px-6 py-3 text-[11px] font-semibold tracking-[2px] text-white"
            >
              BUKA
            </Link>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-[10px] sm:flex-row">
        <Stat label="Total" nilai={total} />
        <Stat label="Tersedia" nilai={tersedia} />
        <Stat label="Terjual" nilai={terjual} redup />
      </div>
    </div>
  );
}
