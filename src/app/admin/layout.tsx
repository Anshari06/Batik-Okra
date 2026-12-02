"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  CirclePlus,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase-browser";
import FeatureBadge, { type FeatureState } from "@/components/admin/FeatureBadge";

type Menu = {
  href: string;
  label: string;
  Icon: typeof Package;
  badge?: FeatureState;
  exact?: boolean;
};

const GRUP: { judul: string; menu: Menu[] }[] = [
  {
    judul: "Ringkasan",
    menu: [{ href: "/admin", label: "Dashboard", Icon: LayoutDashboard, exact: true }],
  },
  {
    judul: "Katalog",
    menu: [
      { href: "/admin/produk", label: "Kelola Produk", Icon: Package, exact: true },
      { href: "/admin/produk/baru", label: "Tambah Produk", Icon: CirclePlus },
    ],
  },
  {
    judul: "Halaman",
    menu: [
      { href: "/admin/konten/beranda", label: "Beranda", Icon: FileText, badge: "NEXT_UPDATE" },
      { href: "/admin/konten/kunjungi", label: "Kunjungi", Icon: FileText, badge: "NEXT_UPDATE" },
    ],
  },
  {
    judul: "Akun",
    menu: [{ href: "/admin/pengaturan", label: "Pengaturan", Icon: Settings }],
  },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [buka, setBuka] = useState(false);
  const [email, setEmail] = useState("");

  useEffect(() => {
    void supabaseBrowser.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? "");
    });
  }, []);

  // Tutup drawer setiap pindah halaman
  useEffect(() => setBuka(false), [pathname]);

  async function keluar() {
    await supabaseBrowser.auth.signOut();
    router.replace("/login");
    router.refresh();
  }

  const aktif = (m: Menu) => (m.exact ? pathname === m.href : pathname.startsWith(m.href));
  // user_metadata kosong di akun ini, jadi pakai label tetap.
  const tampilNama = "Admin Batik Okra";

  const sidebar = (
    <div className="flex h-full flex-col bg-black text-white">
      <Link href="/admin" className="flex items-center gap-3 px-6 py-6">
        {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG lokal */}
        <img src="/assets/logomark.svg" alt="" width={28} height={28} className="h-7 w-7" />
        <span className="text-[13px] font-extrabold tracking-[1px]">BATIK OKRA</span>
      </Link>

      <nav className="flex flex-1 flex-col gap-7 overflow-y-auto px-3 pb-6">
        {GRUP.map((grup) => (
          <div key={grup.judul} className="flex flex-col gap-1">
            <p className="px-3 pb-1 text-[10px] font-semibold tracking-[1.5px] text-[#6b6b6b]">
              {grup.judul}
            </p>
            {grup.menu.map((m) => {
              const on = aktif(m);
              return (
                <Link
                  key={m.href}
                  href={m.href}
                  aria-current={on ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-[3px] px-3 py-[9px] text-[13px] ${
                    on ? "bg-white font-semibold text-black" : "text-[#b4b4b4] hover:bg-[#1a1a1a] hover:text-white"
                  }`}
                >
                  <m.Icon size={16} strokeWidth={1.75} className="shrink-0" />
                  <span className="flex-1 truncate">{m.label}</span>
                  {m.badge ? <FeatureBadge state={m.badge} /> : null}
                </Link>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="border-t border-[#242424] p-3">
        <div className="flex items-center gap-3 px-2 py-2">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#242424] text-[12px] font-semibold uppercase">
            {tampilNama.slice(0, 1)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[12px] font-medium">{tampilNama}</p>
            <p className="truncate text-[11px] text-[#7a7a7a]">{email || "memuat…"}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={keluar}
          className="mt-1 flex w-full items-center gap-3 rounded-[3px] px-3 py-[9px] text-[13px] text-[#b4b4b4] hover:bg-[#1a1a1a] hover:text-white"
        >
          <LogOut size={16} strokeWidth={1.75} />
          Keluar
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f6f6f6]">
      {/* Desktop: sidebar tetap */}
      <aside className="fixed inset-y-0 left-0 hidden w-[240px] lg:block">{sidebar}</aside>

      {/* Mobile: drawer */}
      {buka ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setBuka(false)}
            aria-hidden
          />
          <div className="absolute inset-y-0 left-0 w-[260px]">{sidebar}</div>
        </div>
      ) : null}

      <div className="lg:pl-[240px]">
        <header className="sticky top-0 z-40 flex items-center gap-3 border-b border-[#e5e5e5] bg-[#f6f6f6]/90 px-4 py-3 backdrop-blur lg:hidden">
          <button
            type="button"
            onClick={() => setBuka(true)}
            aria-label="Buka menu"
            className="rounded-[3px] border border-[#dcdcdc] bg-white p-2"
          >
            {buka ? <X size={16} /> : <Menu size={16} />}
          </button>
          <span className="text-[12px] font-bold tracking-[1px]">BATIK OKRA — ADMIN</span>
        </header>

        <main className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
          {children}
        </main>
      </div>
    </div>
  );
}
