"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function RatingPage() {
  const [data, setData] = useState<any>(null);

  const loadRating = async () => {
    const res = await fetch("/api/rating");
    const json = await res.json();
    setData(json);
  };

  useEffect(() => {
    loadRating();
  }, []);

  const color = (avg: number) => {
    if (avg >= 4.5) return "text-green-400";
    if (avg >= 3.5) return "text-blue-400";
    if (avg >= 2.5) return "text-yellow-300";
    return "text-red-400";
  };

  if (!data) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        Жүктөлүүдө...
      </main>
    );
  }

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

        <div className="mb-12">
          <p className="text-blue-300 font-semibold mb-3">
            МЕКТЕП РЕЙТИНГИ
          </p>

          <h1 className="text-7xl font-black uppercase">
            Рейтинг
          </h1>

          <p className="text-slate-300 mt-4 text-lg">
            Класстар, предметтер жана окуучулар боюнча жалпы күчтүү рейтинг
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-10">
          <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-7 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Күчтүү класстар</h2>

            <div className="space-y-4">
              {data.classRanking.map((c: any, index: number) => (
                <div
                  key={c.id}
                  className="bg-black/30 border border-white/10 rounded-2xl p-5 flex justify-between items-center"
                >
                  <div>
                    <p className="text-blue-300">#{index + 1}</p>
                    <h3 className="text-2xl font-bold">{c.name}</h3>
                    <p className="text-slate-400 text-sm">{c.count} баа</p>
                  </div>

                  <div className={`text-4xl font-black ${color(c.average)}`}>
                    {c.average || "-"}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-7 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Күчтүү предметтер</h2>

            <div className="space-y-4">
              {data.subjectRanking.map((s: any, index: number) => (
                <div
                  key={s.id}
                  className="bg-black/30 border border-white/10 rounded-2xl p-5 flex justify-between items-center"
                >
                  <div>
                    <p className="text-blue-300">#{index + 1}</p>
                    <h3 className="text-xl font-bold">{s.name}</h3>
                    <p className="text-slate-400 text-sm">{s.count} баа</p>
                  </div>

                  <div className={`text-4xl font-black ${color(s.average)}`}>
                    {s.average || "-"}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-7 shadow-2xl">
            <h2 className="text-2xl font-bold mb-6">Күчтүү окуучулар</h2>

            <div className="space-y-4">
              {data.studentRanking.slice(0, 10).map((s: any, index: number) => (
                <div
                  key={s.id}
                  className="bg-black/30 border border-white/10 rounded-2xl p-5 flex justify-between items-center"
                >
                  <div>
                    <p className="text-blue-300">#{index + 1}</p>
                    <h3 className="text-xl font-bold">{s.name}</h3>
                    <p className="text-slate-400 text-sm">
                      {s.classroom} • {s.count} баа
                    </p>
                  </div>

                  <div className={`text-4xl font-black ${color(s.average)}`}>
                    {s.average || "-"}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl">
          <h2 className="text-3xl font-black mb-8">
            Класстар боюнча предмет рейтинги
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {data.classSubjectRanking.map((c: any) => (
              <div
                key={c.id}
                className="bg-black/30 border border-white/10 rounded-[28px] p-6"
              >
                <h3 className="text-3xl font-black mb-5">{c.name}</h3>

                <div className="space-y-3">
                  {c.subjects.map((s: any, index: number) => (
                    <div
                      key={s.id}
                      className="flex justify-between items-center border-b border-white/10 pb-3"
                    >
                      <div>
                        <p className="text-slate-300">
                          #{index + 1} {s.name}
                        </p>
                        <p className="text-slate-500 text-sm">{s.count} баа</p>
                      </div>

                      <span className={`text-2xl font-black ${color(s.average)}`}>
                        {s.average || "-"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}