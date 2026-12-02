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

  // Keterangan "terakhir diperbarui" diambil dari produk terbaru (getProducts urut created_at desc).
  const updateTerakhir = produk[0]?.created_at
    ? new Intl.DateTimeFormat("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(new Date(produk[0].created_at))
    : null;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold tracking-[-0.3px] text-black">Dashboard</h1>
          <p className="mt-1 text-[13px] text-[#6b6b6b]">
            Ringkasan stok katalog Batik Okra hari ini.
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

      {/* Card sambutan: foto workshop asli Batik Okra, digelapkan supaya teks terbaca. */}
      <section className="relative isolate overflow-hidden rounded-[2px] bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element -- aset lokal */}
        <img
          src="/assets/tentang.jpg"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[55%_78%]"
        />
        {/* Gradasi gelap di kiri supaya teks terbaca, kain batik tetap kelihatan di kanan. */}
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/90 via-black/70 to-black/35" />
        <div className="flex flex-wrap items-end justify-between gap-6 px-6 py-7 sm:px-8 sm:py-9">
          <div className="min-w-0">
            <p className="text-[12px] text-[#c9c9c9]">Selamat datang kembali</p>
            <p className="mt-1 truncate text-[24px] font-bold tracking-[-0.3px] text-white sm:text-[28px]">
              {email || "Admin Batik Okra"}
            </p>
          </div>
          <p className="text-[12px] text-[#c9c9c9]">
            {updateTerakhir ? `Katalog diperbarui ${updateTerakhir}` : "Katalog belum berisi produk"}
          </p>
        </div>
      </section>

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
