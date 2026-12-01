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
    <div className="flex min-h-screen flex-col bg-white">
      {/* Admin Bar — frame Figma 829:1434 */}
      <header className="flex items-center justify-between bg-black px-6 py-[14px] md:px-[32px]">
        <Link href="/admin" className="flex items-center gap-[10px]">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG lokal */}
          <img
            src="/assets/logomark.svg"
            alt=""
            width={30}
            height={30}
            className="h-[30px] w-[30px]"
          />
          <span className="text-[14px] font-extrabold tracking-[1px] text-white">
            BATIK OKRA — ADMIN
          </span>
        </Link>
        <div className="flex items-center gap-5 text-[12px] text-[#ccc]">
          <Link href="/admin" className="hover:text-white">
            Admin
          </Link>
          <button type="button" onClick={keluar} className="hover:text-white">
            Keluar
          </button>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1440px] flex-1 px-6 py-8 md:px-[60px] md:py-10">
        {children}
      </main>
    </div>
  );
}
