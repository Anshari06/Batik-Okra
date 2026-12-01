"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [proses, setProses] = useState(false);

  async function masuk(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setProses(true);

    const { error } = await supabaseBrowser.auth.signInWithPassword({ email, password });
    if (error) {
      setError("Email atau password salah.");
      setProses(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f2f2f2] px-6 py-12">
      <form
        onSubmit={masuk}
        className="flex w-full max-w-[380px] flex-col gap-5 rounded-[3px] bg-white p-8"
      >
        <div className="flex flex-col gap-1">
          <p className="text-[14px] font-extrabold tracking-[1px] text-black">
            BATIK OKRA SURABAYA
          </p>
          <p className="text-[12px] tracking-[2px] text-[#8a8a8a]">MASUK ADMIN</p>
        </div>

        <label className="flex flex-col gap-2 text-[12px] tracking-[1px] text-[#333]">
          EMAIL
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-[2px] border border-[#e0e0e0] px-4 py-[10px] text-[14px] text-black outline-none focus:border-black"
          />
        </label>

        <label className="flex flex-col gap-2 text-[12px] tracking-[1px] text-[#333]">
          PASSWORD
          <input
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-[2px] border border-[#e0e0e0] px-4 py-[10px] text-[14px] text-black outline-none focus:border-black"
          />
        </label>

        {error ? <p className="text-[13px] text-[#c62828]">{error}</p> : null}

        <button
          type="submit"
          disabled={proses}
          className="rounded-[2px] bg-black px-6 py-[12px] text-[11px] font-semibold tracking-[2px] text-white disabled:opacity-60"
        >
          {proses ? "MEMPROSES..." : "MASUK"}
        </button>

        <Link href="/" className="text-center text-[12px] text-[#8a8a8a] hover:text-black">
          ← Kembali ke situs
        </Link>
      </form>
    </div>
  );
}
