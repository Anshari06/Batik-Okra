import Link from "next/link";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { CirclePlus, Package } from "lucide-react";
import { formatRupiah } from "@/lib/constants";
import { getProducts } from "@/lib/products";
import StatusBadge from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

// Identitas admin dari sesi login (cookie @supabase/ssr). Akun ini belum punya
// nama di user_metadata, jadi yang ditampilkan email.
async function adminAktif() {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    { cookies: { getAll: () => cookies().getAll(), setAll: () => {} } }
  );
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user?.email ?? "";
}

function Angka({ label, nilai, ket }: { label: string; nilai: string; ket?: string }) {
  return (
    <div className="flex flex-col gap-2 border-t-2 border-black bg-white px-5 py-5">
      <p className="text-[12px] text-[#6b6b6b]">{label}</p>
      <p className="text-[32px] font-bold leading-none tracking-[-0.5px] tabular-nums text-black">
        {nilai}
      </p>
      {ket ? <p className="text-[11px] text-[#9a9a9a]">{ket}</p> : null}
    </div>
  );
}

export default async function AdminPage() {
  const produk = await getProducts();
  const email = await adminAktif();

  const tersedia = produk.filter((p) => p.status === "TERSEDIA");
  const terjual = produk.length - tersedia.length;
  const nilaiStok = tersedia.reduce((jumlah, p) => jumlah + p.harga, 0);
  const terbaru = produk.slice(0, 5);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-[-0.3px] text-black">Dashboard</h1>
          <p className="mt-1 text-[13px] text-[#6b6b6b]">
            Masuk sebagai {email || "admin"} · ringkasan stok katalog Batik Okra hari ini.
          </p>
        </div>
        <Link
          href="/admin/produk/baru"
          className="flex items-center gap-2 rounded-[2px] bg-black px-5 py-3 text-[11px] font-semibold tracking-[1.5px] text-white hover:bg-[#242424]"
        >
          <CirclePlus size={15} />
          TAMBAH PRODUK
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-px bg-[#e5e5e5] sm:grid-cols-2 lg:grid-cols-4">
        <Angka label="Total produk" nilai={String(produk.length)} ket="Seluruh motif terdaftar" />
        <Angka label="Tersedia" nilai={String(tersedia.length)} ket="Masih bisa dibeli" />
        <Angka label="Terjual" nilai={String(terjual)} ket="Tetap tampil di katalog" />
        <Angka
          label="Nilai stok tersedia"
          nilai={formatRupiah(nilaiStok)}
          ket="Jumlah harga produk tersedia"
        />
      </div>

      <section className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-[15px] font-semibold text-black">Produk terbaru</h2>
          <Link href="/admin/produk" className="text-[12px] text-[#6b6b6b] underline hover:text-black">
            Lihat semua
          </Link>
        </div>

        {terbaru.length === 0 ? (
          <div className="flex flex-col items-center gap-3 border border-dashed border-[#dcdcdc] bg-white py-14">
            <Package size={28} strokeWidth={1} className="text-[#c4c4c4]" />
            <p className="text-[14px] text-[#6b6b6b]">Katalog masih kosong.</p>
            <Link
              href="/admin/produk/baru"
              className="rounded-[2px] bg-black px-5 py-3 text-[11px] font-semibold tracking-[1.5px] text-white"
            >
              TAMBAH PRODUK PERTAMA
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-[#ededed] border border-[#e5e5e5] bg-white">
            {terbaru.map((p) => (
              <Link
                key={p.kode}
                href={`/produk/${p.kode}`}
                className="flex items-center gap-4 px-4 py-3 hover:bg-[#fafafa]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- URL Storage */}
                <img
                  src={p.image_url ?? "/assets/logomark.svg"}
                  alt={p.nama}
                  className="h-11 w-11 shrink-0 rounded-[2px] object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-medium text-black">{p.nama}</p>
                  <p className="truncate text-[11px] text-[#9a9a9a]">{p.kode}</p>
                </div>
                <p className="hidden text-[13px] font-semibold tabular-nums text-black sm:block">
                  {formatRupiah(p.harga)}
                </p>
                <StatusBadge status={p.status} />
              </Link>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
