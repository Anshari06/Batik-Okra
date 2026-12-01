"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";

const INPUT =
  "w-full rounded-[3px] border border-[#e0e0e0] px-[14px] py-3 text-[14px] text-black outline-none placeholder:text-[#8a8a8a] focus:border-black";

// Frame Figma 829:1355 — Admin Login
export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [lihatSandi, setLihatSandi] = useState(false);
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
        className="flex w-[400px] max-w-full flex-col gap-6 rounded-[4px] bg-white p-10"
      >
        <div className="flex flex-col items-center gap-[10px]">
          {/* eslint-disable-next-line @next/next/no-img-element -- logo SVG lokal */}
          <img
            src="/assets/logomark.svg"
            alt=""
            width={30}
            height={30}
            className="h-[30px] w-[30px]"
          />
          <p className="text-[16px] font-extrabold tracking-[1px] text-black">
            BATIK OKRA SURABAYA
          </p>
        </div>

        <p className="text-center text-[22px] font-bold text-black">Masuk Admin</p>

        <label className="flex flex-col gap-[6px]">
          <span className="text-[13px] font-medium text-[#333]">Email</span>
          <input
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Masukkan email"
            className={INPUT}
          />
        </label>

        <label className="flex flex-col gap-[6px]">
          <span className="text-[13px] font-medium text-[#333]">Kata sandi</span>
          <div className="relative">
            <input
              type={lihatSandi ? "text" : "password"}
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan kata sandi"
              className={`${INPUT} pr-[110px]`}
            />
            <button
              type="button"
              onClick={() => setLihatSandi((v) => !v)}
              className="absolute right-[14px] top-1/2 -translate-y-1/2 text-[12px] text-[#8a8a8a] hover:text-black"
            >
              {lihatSandi ? "Sembunyikan" : "Tampilkan"}
            </button>
          </div>
        </label>

        {error ? <p className="text-[13px] text-[#c62828]">{error}</p> : null}

        <button
          type="submit"
          disabled={proses}
          className="w-full rounded-[2px] bg-black py-[14px] text-[12px] font-semibold tracking-[2px] text-white disabled:opacity-60"
        >
          {proses ? "MEMPROSES..." : "MASUK"}
        </button>
      </form>
    </div>
  );
}
