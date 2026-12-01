import Link from "next/link";
import { CheckCircle2, Package, XCircle } from "lucide-react";
import { getStatistik } from "@/lib/products";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const { total, tersedia, terjual } = await getStatistik();

  const kartu = [
    { label: "TOTAL PRODUK", nilai: total, Icon: Package },
    { label: "TERSEDIA", nilai: tersedia, Icon: CheckCircle2 },
    { label: "TERJUAL", nilai: terjual, Icon: XCircle },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="text-[24px] font-bold tracking-[3px] text-black">DASHBOARD</h1>
        <p className="text-[14px] text-[#8a8a8a]">
          Ringkasan stok Batik Okra. Setiap motif hanya satu produk.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        {kartu.map(({ label, nilai, Icon }) => (
          <div key={label} className="flex flex-col gap-4 rounded-[3px] bg-white p-6">
            <Icon size={20} className="text-[#8a8a8a]" />
            <div className="flex flex-col gap-1">
              <p className="text-[32px] font-bold leading-none text-black">{nilai}</p>
              <p className="text-[11px] font-semibold tracking-[2px] text-[#8a8a8a]">{label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/admin/produk"
          className="rounded-[2px] bg-black px-6 py-[12px] text-[11px] font-semibold tracking-[2px] text-white"
        >
          KELOLA PRODUK
        </Link>
        <Link
          href="/admin/produk/baru"
          className="rounded-[2px] border border-[#e0e0e0] bg-white px-6 py-[12px] text-[11px] font-semibold tracking-[2px] text-black hover:border-black"
        >
          TAMBAH PRODUK
        </Link>
      </div>
    </div>
  );
}
