"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SubjectsPage() {
  const [subjects, setSubjects] = useState<any[]>([]);
  const [name, setName] = useState("");

  const loadSubjects = async () => {
    const data = await fetch("/api/subject").then((r) => r.json());
    setSubjects(data);
  };

  const addSubject = async () => {
    if (!name) return;

    await fetch("/api/subject", {
      method: "POST",
      body: JSON.stringify({ name }),
    });

    setName("");
    loadSubjects();
  };

  useEffect(() => {
    loadSubjects();
  }, []);

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950 via-black to-purple-950" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(59,130,246,0.35),transparent_35%)]" />

      <div className="relative z-10 max-w-7xl mx-auto px-10 py-8">
        <nav className="flex items-center justify-between mb-12">
          <Link href="/" className="text-2xl font-black tracking-widest">
            <span className="text-blue-400">ЭЛЕКТРОНДУК</span> МЕКТЕП
          </Link>

          <Link href="/" className="text-slate-300 hover:text-blue-300">
            Башкы бет
          </Link>
        </nav>

        <div className="mb-10">
          <p className="text-blue-300 font-semibold mb-3">
            ОКУУ ПРЕДМЕТТЕРИ
          </p>
          <h1 className="text-6xl font-black uppercase"> Предметтер</h1>
          <p className="text-slate-300 mt-4">
            Мектептеги предметтерди кошуу жана башкаруу
          </p>
        </div>

        <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl mb-8">
          <h2 className="text-2xl font-bold mb-6"> Жаңы предмет кошуу</h2>

          <div className="grid md:grid-cols-[1fr_220px] gap-4">
            <input
              placeholder="Мисалы: Математика"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-black/30 border border-white/20 text-white placeholder:text-slate-400 px-5 py-4 rounded-2xl outline-none focus:border-blue-400"
            />

            <button
              onClick={addSubject}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-4 rounded-2xl font-bold shadow-2xl shadow-blue-600/30"
            >
              Кошуу
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {subjects.map((s, index) => (
            <div
              key={s.id}
              className="bg-white/10 border border-white/10 backdrop-blur rounded-[30px] p-6 hover:bg-white/15 transition"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-blue-300 text-sm mb-2">
                    Предмет №{index + 1}
                  </p>
                  <h2 className="text-2xl font-bold">{s.name}</h2>
                </div>

                <div className="text-4xl"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}