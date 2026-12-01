"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  async function keluar() {
    await supabaseBrowser.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      <header className="flex items-center justify-between bg-white px-6 py-4 md:px-[60px]">
        <Link href="/admin" className="text-[14px] font-extrabold tracking-[1px] text-black">
          BATIK OKRA ADMIN
        </Link>
        <div className="flex items-center gap-6">
          <Link href="/admin" className="text-[12px] tracking-[2px] text-[#333] hover:text-black">
            DASHBOARD
          </Link>
          <Link
            href="/admin/produk"
            className="text-[12px] tracking-[2px] text-[#333] hover:text-black"
          >
            PRODUK
          </Link>
          <Link href="/" className="text-[12px] tracking-[2px] text-[#333] hover:text-black">
            LIHAT SITUS
          </Link>
          <button
            type="button"
            onClick={keluar}
            className="text-[12px] tracking-[2px] text-[#c62828] hover:text-black"
          >
            KELUAR
          </button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-[1440px] p-6 md:p-[60px]">{children}</main>
    </div>
  );
}
