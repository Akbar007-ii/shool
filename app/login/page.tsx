"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    if (!email || !password) {
      alert("Email жана пароль жаз");
      return;
    }

    const res = await fetch("/api/login", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (!data.success) {
      alert("Email же пароль туура эмес");
      return;
    }

    localStorage.setItem("user", JSON.stringify(data.user));
    router.push("/");
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="fixed inset-0 bg-gradient-to-br from-black via-blue-950 to-purple-950 opacity-95" />

      <div className="relative z-10 w-full max-w-md bg-white/10 border border-white/20 backdrop-blur-xl rounded-[35px] p-8 shadow-2xl">
        <p className="text-blue-400 font-bold tracking-[5px] text-sm mb-3">
          ЭЛЕКТРОНДУК МЕКТЕП
        </p>

        <h1 className="text-5xl font-black mb-3">Кирүү</h1>

        <p className="text-slate-300 mb-8">
          Системага кирүү үчүн email жана пароль жазыңыз
        </p>

        <div className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full bg-black/30 border border-white/20 text-white placeholder:text-slate-400 px-5 py-4 rounded-2xl outline-none focus:border-blue-400"
          />

          <input
            type="password"
            placeholder="Пароль"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black/30 border border-white/20 text-white placeholder:text-slate-400 px-5 py-4 rounded-2xl outline-none focus:border-blue-400"
          />

          <button
            onClick={login}
            className="w-full bg-blue-600 hover:bg-blue-700 transition py-4 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-600/30"
          >
            Кирүү
          </button>
        </div>
      </div>
    </main>
  );
}