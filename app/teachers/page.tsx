"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");

  const loadTeachers = async () => {
    const data = await fetch("/api/teacher").then((r) => r.json());
    setTeachers(data);
  };

  const addTeacher = async () => {
    if (!name || !email || !password) return;

    await fetch("/api/teacher", {
      method: "POST",
      body: JSON.stringify({ name, email, password }),
    });

    setName("");
    setEmail("");
    setPassword("");
    loadTeachers();
  };

  const deleteTeacher = async (id: number) => {
    await fetch("/api/teacher", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    loadTeachers();
  };

  const startEdit = (teacher: any) => {
    setEditingId(teacher.id);
    setEditName(teacher.name);
    setEditEmail(teacher.email);
  };

  const saveEdit = async () => {
    await fetch("/api/teacher", {
      method: "PUT",
      body: JSON.stringify({
        id: editingId,
        name: editName,
        email: editEmail,
      }),
    });

    setEditingId(null);
    loadTeachers();
  };

  useEffect(() => {
    loadTeachers();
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
            МЕКТЕП КЫЗМАТКЕРЛЕРИ
          </p>
          <h1 className="text-6xl font-black uppercase">
             Мугалимдер
          </h1>
          <p className="text-slate-300 mt-4">
            Мугалимдерди кошуу, өзгөртүү жана өчүрүү панели
          </p>
        </div>

        <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl mb-8">
          <h2 className="text-2xl font-bold mb-6"> Жаңы мугалим кошуу</h2>

          <div className="grid md:grid-cols-4 gap-4">
            <input
              placeholder="Аты-жөнү"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-black/30 border border-white/20 text-white placeholder:text-slate-400 px-5 py-4 rounded-2xl outline-none focus:border-blue-400"
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-black/30 border border-white/20 text-white placeholder:text-slate-400 px-5 py-4 rounded-2xl outline-none focus:border-blue-400"
            />

            <input
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-black/30 border border-white/20 text-white placeholder:text-slate-400 px-5 py-4 rounded-2xl outline-none focus:border-blue-400"
            />

            <button
              onClick={addTeacher}
              className="bg-blue-600 hover:bg-blue-700 px-5 py-4 rounded-2xl font-bold shadow-2xl shadow-blue-600/30"
            >
              Кошуу
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {teachers.map((t) => (
            <div
              key={t.id}
              className="bg-white/10 border border-white/10 backdrop-blur rounded-[30px] p-6 hover:bg-white/15 transition"
            >
              {editingId === t.id ? (
                <div className="space-y-4">
                  <input
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full bg-black/30 border border-white/20 text-white px-5 py-4 rounded-2xl outline-none"
                  />

                  <input
                    value={editEmail}
                    onChange={(e) => setEditEmail(e.target.value)}
                    className="w-full bg-black/30 border border-white/20 text-white px-5 py-4 rounded-2xl outline-none"
                  />

                  <div className="flex gap-3">
                    <button
                      onClick={saveEdit}
                      className="bg-green-500 hover:bg-green-600 px-5 py-3 rounded-2xl font-bold"
                    >
                      💾 Сактоо
                    </button>

                    <button
                      onClick={() => setEditingId(null)}
                      className="bg-slate-600 hover:bg-slate-700 px-5 py-3 rounded-2xl font-bold"
                    >
                      Жабуу
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-3xl font-bold">{t.name}</h2>
                      <p className="text-blue-300 mt-2">{t.email}</p>
                    </div>

                    <div className="bg-blue-600/30 border border-blue-400/30 px-4 py-2 rounded-2xl text-sm">
                      Мугалим
                    </div>
                  </div>

                  <div className="flex gap-3 mt-6">
                    <button
                      onClick={() => startEdit(t)}
                      className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-2xl font-bold"
                    >
                       Өзгөртүү
                    </button>

                    <button
                      onClick={() => deleteTeacher(t.id)}
                      className="bg-red-500 hover:bg-red-600 px-5 py-3 rounded-2xl font-bold"
                    >
                       Өчүрүү
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}