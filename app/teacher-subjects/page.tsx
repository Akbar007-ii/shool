"use client";

import { useEffect, useState } from "react";

export default function TeacherSubjectsPage() {
  const [teachers, setTeachers] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [teacherId, setTeacherId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const t = await fetch("/api/teacher").then((r) => r.json());
    const s = await fetch("/api/subject").then((r) => r.json());

    setTeachers(t);
    setSubjects(s);
  };

  const bindSubject = async () => {
    if (!teacherId || !subjectId) {
      setMessage("Мугалим жана предмет танда!");
      return;
    }

    const res = await fetch("/api/teacher-subject", {
      method: "POST",
      body: JSON.stringify({ teacherId, subjectId }),
    });

    if (!res.ok) {
      setMessage("Бул предмет мурун эле байланган болушу мүмкүн");
      return;
    }

    setMessage("✅ Предмет мугалимге байланды!");
    setTeacherId("");
    setSubjectId("");
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main className="min-h-screen bg-slate-950 text-white p-10">
      <h1 className="text-4xl font-bold mb-6">🔗 Мугалимге предмет байлоо</h1>

      {message && (
        <div className="mb-6 bg-white/10 border border-white/20 rounded-xl p-4">
          {message}
        </div>
      )}

      <div className="grid md:grid-cols-3 gap-4">
        <select
          value={teacherId}
          onChange={(e) => setTeacherId(e.target.value)}
          className="bg-white text-black px-4 py-3 rounded-xl"
        >
          <option value="">Мугалим танда</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        <select
          value={subjectId}
          onChange={(e) => setSubjectId(e.target.value)}
          className="bg-white text-black px-4 py-3 rounded-xl"
        >
          <option value="">Предмет танда</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <button
          onClick={bindSubject}
          className="bg-blue-500 hover:bg-blue-600 px-5 py-3 rounded-xl font-bold"
        >
          Байлоо
        </button>
      </div>
    </main>
  );
}
