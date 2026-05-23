"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    const res = await fetch("/api/register", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error);
      return;
    }

    alert("Аккаунт түзүлдү!");
  };

  return (
    <main className="min-h-screen flex items-center justify-center relative overflow-hidden text-white">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e')] bg-cover bg-center" />
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div className="relative z-10 w-[420px] rounded-3xl border border-white/30 bg-white/10 backdrop-blur-xl shadow-2xl px-10 py-12">
        <h1 className="text-5xl font-bold text-center mb-3">Create Account</h1>
        <p className="text-center text-white/70 mb-10">Sign up to continue</p>

        <input
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full mb-5 bg-transparent border-b border-white/70 px-1 py-3 outline-none placeholder-white/80 text-white"
        />

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-5 bg-transparent border-b border-white/70 px-1 py-3 outline-none placeholder-white/80 text-white"
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-8 bg-transparent border-b border-white/70 px-1 py-3 outline-none placeholder-white/80 text-white"
        />

        <button
          onClick={register}
          className="w-full rounded-full bg-gradient-to-r from-orange-500 to-amber-300 py-3 font-bold text-white shadow-lg hover:scale-105 transition"
        >
          Register
        </button>

        <p className="text-center text-white/80 mt-7">
          Already have an account?{" "}
          <Link href="/login" className="font-bold hover:text-yellow-300 transition">
            Login
          </Link>
        </p>
      </div>
    </main>
  );
}