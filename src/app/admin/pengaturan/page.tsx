"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabaseBrowser } from "@/lib/supabase-browser";

const INPUT =
  "rounded-[2px] border border-[#e0e0e0] bg-white px-4 py-[10px] text-[14px] text-black outline-none focus:border-black";
const LABEL = "text-[11px] font-semibold tracking-[1.5px] text-[#8a8a8a]";

export default function PengaturanPage() {
  const [email, setEmail] = useState("");

  useEffect(() => {
    void supabaseBrowser.auth.getUser().then(({ data }) => {
      setEmail(data.user?.email ?? "");
    });
  }, []);

  return (
    <div className="flex max-w-[560px] flex-col gap-6">
      <div>
        <h1 className="text-[24px] font-bold tracking-[-0.2px] text-black">Pengaturan</h1>
        <p className="mt-1 text-[13px] text-[#6b6b6b]">Profil akun admin yang sedang login.</p>
      </div>

      <div className="flex flex-col gap-5 border border-[#e5e5e5] bg-white p-6">
        <label className="flex flex-col gap-2">
          <span className={LABEL}>NAMA TAMPILAN</span>
          <input readOnly value="Admin Batik Okra" className={`${INPUT} bg-[#fafafa] text-[#6b6b6b]`} />
        </label>

        <label className="flex flex-col gap-2">
          <span className={LABEL}>EMAIL</span>
          <input
            readOnly
            value={email || "memuat…"}
            className={`${INPUT} bg-[#fafafa] text-[#6b6b6b]`}
          />
        </label>

        <p className="border-t border-[#ededed] pt-4 text-[12px] leading-[1.6] text-[#8a8a8a]">
          Nama tampilan tetap “Admin Batik Okra”. Untuk mengganti email atau kata sandi, gunakan
          dashboard Supabase → Authentication → Users.
        </p>

        <Link href="/admin" className="w-fit text-[12px] text-[#6b6b6b] underline hover:text-black">
          Kembali ke dashboard
        </Link>
      </div>
    </div>
  );
}
