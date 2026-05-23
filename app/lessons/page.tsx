"use client";

import { useEffect, useState } from "react";

export default function LessonsPage() {
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);

  const [date, setDate] = useState("");
  const [topic, setTopic] = useState("");
  const [quarter, setQuarter] = useState("");
  const [classroomId, setClassroomId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [teacherId, setTeacherId] = useState("");
  const [message, setMessage] = useState("");

  const loadData = async () => {
    const c = await fetch("/api/classroom").then((r) => r.json());
    const s = await fetch("/api/subject").then((r) => r.json());
    const t = await fetch("/api/teacher").then((r) => r.json());

    setClassrooms(c);
    setSubjects(s);
    setTeachers(t);
  };

  const createLesson = async () => {
    if (!date || !topic || !quarter || !classroomId || !subjectId || !teacherId) {
      setMessage("Бардык талааларды толтур!");
      return;
    }

    const res = await fetch("/api/lesson", {
      method: "POST",
      body: JSON.stringify({
        date,
        topic,
        quarter,
        classroomId,
        subjectId,
        teacherId,
      }),
    });

    if (!res.ok) {
      setMessage("Сабак түзүлбөй калды");
      return;
    }

    setMessage("✅ Сабак түзүлдү");
    setDate("");
    setTopic("");
    setQuarter("");
    setClassroomId("");
    setSubjectId("");
    setTeacherId("");
  };

  useEffect(() => {
    loadData();
  }, []);

  return (
    <main className="min-h-screen bg-slate-100 p-10 text-slate-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <h1 className="text-5xl font-bold text-blue-950">📚 Сабак түзүү</h1>
          <p className="text-slate-600 mt-3 text-lg">
            Журнал үчүн дата, тема, чейрек, класс жана предмет тандаңыз
          </p>
        </div>

        {message && (
          <div className="mb-6 bg-blue-100 text-blue-900 px-5 py-4 rounded-2xl border border-blue-200 font-semibold">
            {message}
          </div>
        )}

        <div className="bg-white rounded-3xl p-8 border shadow">
          <div className="grid md:grid-cols-2 gap-5">
            <div>
              <label className="block mb-2 font-bold text-slate-700">Дата</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-white text-slate-900 px-5 py-4 rounded-2xl border border-slate-300 outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-bold text-slate-700">Сабактын темасы</label>
              <input
                placeholder="Мисалы: Квадраттык теңдемелер"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full bg-white text-slate-900 px-5 py-4 rounded-2xl border border-slate-300 outline-none focus:border-blue-500 placeholder:text-slate-400"
              />
            </div>

            <div>
              <label className="block mb-2 font-bold text-slate-700">Чейрек</label>
              <select
                value={quarter}
                onChange={(e) => setQuarter(e.target.value)}
                className="w-full bg-white text-slate-900 px-5 py-4 rounded-2xl border border-slate-300 outline-none focus:border-blue-500"
              >
                <option value="">Чейрек танда</option>
                <option value="1">1-чейрек</option>
                <option value="2">2-чейрек</option>
                <option value="3">3-чейрек</option>
                <option value="4">4-чейрек</option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-bold text-slate-700">Класс</label>
              <select
                value={classroomId}
                onChange={(e) => setClassroomId(e.target.value)}
                className="w-full bg-white text-slate-900 px-5 py-4 rounded-2xl border border-slate-300 outline-none focus:border-blue-500"
              >
                <option value="">Класс танда</option>
                {classrooms.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 font-bold text-slate-700">Предмет</label>
              <select
                value={subjectId}
                onChange={(e) => setSubjectId(e.target.value)}
                className="w-full bg-white text-slate-900 px-5 py-4 rounded-2xl border border-slate-300 outline-none focus:border-blue-500"
              >
                <option value="">Предмет танда</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 font-bold text-slate-700">Мугалим</label>
              <select
                value={teacherId}
                onChange={(e) => setTeacherId(e.target.value)}
                className="w-full bg-white text-slate-900 px-5 py-4 rounded-2xl border border-slate-300 outline-none focus:border-blue-500"
              >
                <option value="">Мугалим танда</option>
                {teachers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button
            onClick={createLesson}
            className="mt-8 bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-4 rounded-2xl font-bold"
          >
            📘 Сабак түзүү
          </button>
        </div>
      </div>
    </main>
  );
}