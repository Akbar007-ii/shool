"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function SchedulesPage() {
  const [schedules, setSchedules] = useState<any[]>([]);
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [teachers, setTeachers] = useState<any[]>([]);

  const [selectedClassroomId, setSelectedClassroomId] = useState("");

  const [editingId, setEditingId] = useState<number | null>(null);

  const [day, setDay] = useState("Дүйшөмбү");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [room, setRoom] = useState("");
  const [classroomId, setClassroomId] = useState("");
  const [subjectId, setSubjectId] = useState("");
  const [teacherId, setTeacherId] = useState("");

  const days = [
    "Дүйшөмбү",
    "Шейшемби",
    "Шаршемби",
    "Бейшемби",
    "Жума",
    "Ишемби",
  ];

  const loadData = async () => {
    const sch = await fetch("/api/schedule").then((r) => r.json());
    const cls = await fetch("/api/classroom").then((r) => r.json());
    const sub = await fetch("/api/subject").then((r) => r.json());
    const tea = await fetch("/api/teacher").then((r) => r.json());

    setSchedules(sch);
    setClassrooms(cls);
    setSubjects(sub);
    setTeachers(tea);
  };

  const clearForm = () => {
    setEditingId(null);
    setStartTime("");
    setEndTime("");
    setRoom("");
    setClassroomId("");
    setSubjectId("");
    setTeacherId("");
  };

  const addOrUpdateSchedule = async () => {
    if (!day || !startTime || !endTime || !room || !classroomId || !subjectId || !teacherId) {
      alert("Негизги талааларды толтур");
      return;
    }

    await fetch("/api/schedule", {
      method: editingId ? "PUT" : "POST",
      body: JSON.stringify({
        id: editingId,
        day,
        startTime,
        endTime,
        room,
        classroomId,
        subjectId,
        teacherId,
      }),
    });

    clearForm();
    loadData();
  };

  const startEdit = (s: any) => {
    setEditingId(s.id);
    setDay(s.day);
    setStartTime(s.startTime);
    setEndTime(s.endTime);
    setRoom(s.room);
    setClassroomId(String(s.classroomId));
    setSubjectId(String(s.subjectId));
    setTeacherId(String(s.teacherId));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteSchedule = async (id: number) => {
    await fetch("/api/schedule", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });

    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  const selectedClassroom = classrooms.find(
    (c) => String(c.id) === String(selectedClassroomId)
  );

  const filteredSchedules = schedules.filter(
    (s) => String(s.classroomId) === String(selectedClassroomId)
  );

  const daySchedules = filteredSchedules
    .filter((s) => s.day === day)
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-black via-blue-950 to-purple-950 opacity-90" />

      <div className="relative z-10 max-w-7xl mx-auto px-8 py-10">
        <nav className="flex items-center justify-between mb-10">
          <Link href="/" className="text-2xl font-black tracking-widest">
            <span className="text-blue-400">ЭЛЕКТРОНДУК</span> МЕКТЕП
          </Link>

          <Link href="/" className="text-slate-300 hover:text-blue-300">
            Башкы бет
          </Link>
        </nav>

        <div className="mb-10">
          <p className="text-blue-300 font-semibold mb-3">САБАК ЖҮГҮРТМӨСҮ</p>
          <h1 className="text-6xl font-black uppercase">Жүгүртмө</h1>
          <p className="text-slate-300 mt-4">
            Классты тандап, күн боюнча сабактарды көрүү
          </p>
        </div>

        <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl mb-8">
          <h2 className="text-2xl font-bold mb-6">
            {editingId ? "Сабакты өзгөртүү" : "Сабак кошуу"}
          </h2>

          <div className="grid md:grid-cols-3 gap-4">
            <select
              value={day}
              onChange={(e) => setDay(e.target.value)}
              className="bg-black/30 border border-white/20 text-white px-5 py-4 rounded-2xl outline-none"
            >
              {days.map((d) => (
                <option className="text-black" key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <input
              type="time"
              value={startTime}
              onChange={(e) => setStartTime(e.target.value)}
              className="bg-black/30 border border-white/20 text-white px-5 py-4 rounded-2xl outline-none"
            />

            <input
              type="time"
              value={endTime}
              onChange={(e) => setEndTime(e.target.value)}
              className="bg-black/30 border border-white/20 text-white px-5 py-4 rounded-2xl outline-none"
            />

            <input
              placeholder="Кабинет"
              value={room}
              onChange={(e) => setRoom(e.target.value)}
              className="bg-black/30 border border-white/20 text-white placeholder:text-slate-400 px-5 py-4 rounded-2xl outline-none"
            />

            <select
              value={classroomId}
              onChange={(e) => setClassroomId(e.target.value)}
              className="bg-black/30 border border-white/20 text-white px-5 py-4 rounded-2xl outline-none"
            >
              <option className="text-black" value="">Класс танда</option>
              {classrooms.map((c) => (
                <option className="text-black" key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <select
              value={subjectId}
              onChange={(e) => setSubjectId(e.target.value)}
              className="bg-black/30 border border-white/20 text-white px-5 py-4 rounded-2xl outline-none"
            >
              <option className="text-black" value="">Предмет танда</option>
              {subjects.map((s) => (
                <option className="text-black" key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>

            <select
              value={teacherId}
              onChange={(e) => setTeacherId(e.target.value)}
              className="bg-black/30 border border-white/20 text-white px-5 py-4 rounded-2xl outline-none"
            >
              <option className="text-black" value="">Мугалим танда</option>
              {teachers.map((t) => (
                <option className="text-black" key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>

           

            <button
              onClick={addOrUpdateSchedule}
              className={`text-white rounded-2xl font-bold ${
                editingId ? "bg-green-600 hover:bg-green-700" : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {editingId ? "Сактоо" : "Сабак кошуу"}
            </button>
          </div>

          {editingId && (
            <button
              onClick={clearForm}
              className="mt-4 bg-slate-600 hover:bg-slate-700 px-5 py-3 rounded-xl font-bold"
            >
              Жокко чыгаруу
            </button>
          )}
        </div>

        <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl mb-8">
          <h2 className="text-2xl font-bold mb-6">Класс танда</h2>

          <div className="flex flex-wrap gap-4">
            {classrooms.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedClassroomId(String(c.id))}
                className={`px-8 py-4 rounded-2xl font-bold transition ${
                  String(c.id) === String(selectedClassroomId)
                    ? "bg-blue-600 shadow-2xl shadow-blue-600/30"
                    : "bg-black/30 border border-white/10 hover:bg-white/10"
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-8">
          <h2 className="text-4xl font-black">
            {selectedClassroom
              ? `${selectedClassroom.name} классынын жүгүртмөсү`
              : "Класс тандаңыз"}
          </h2>
        </div>

        <div className="flex gap-3 mb-8 overflow-x-auto">
          {days.map((d) => (
            <button
              key={d}
              onClick={() => setDay(d)}
              className={`px-6 py-4 rounded-2xl font-bold whitespace-nowrap ${
                day === d
                  ? "bg-blue-600 shadow-2xl shadow-blue-600/30"
                  : "bg-white/10 border border-white/10 hover:bg-white/20"
              }`}
            >
              {d}
            </button>
          ))}
        </div>

        <div className="space-y-6">
          {!selectedClassroomId && (
            <div className="bg-white/10 border border-white/20 rounded-[32px] p-10 text-center text-slate-400">
              Адегенде классты тандаңыз
            </div>
          )}

          {selectedClassroomId && daySchedules.length === 0 && (
            <div className="bg-white/10 border border-white/20 rounded-[32px] p-10 text-center text-slate-400">
              Бул күнү сабак жок
            </div>
          )}

          {daySchedules.map((s, index) => (
            <div
              key={s.id}
              className="relative bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-7 shadow-2xl overflow-hidden"
            >
              <div className="absolute left-0 top-0 h-full w-2 bg-blue-500" />

              <div className="flex justify-between items-start gap-5">
                <div>
                  <p className="text-blue-300 text-xl font-bold mb-3">
                    {s.startTime} - {s.endTime}
                  </p>

                  <div className="flex items-center gap-4 mb-4">
                    <span className="bg-blue-500/20 text-blue-300 px-4 py-2 rounded-2xl font-bold">
                      {index + 1}
                    </span>

                    <h2 className="text-4xl font-black">{s.subject?.name}</h2>
                  </div>

                  <div className="space-y-2 text-slate-300">
                    <p>Кабинет: <span className="text-white font-bold">{s.room}</span></p>
                    <p>Мугалим: <span className="text-white font-bold">{s.teacher?.name}</span></p>
                  </div>

                  <div className="flex gap-3 mt-5">
                    <button
                      onClick={() => startEdit(s)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-bold"
                    >
                      Өзгөртүү
                    </button>

                    <button
                      onClick={() => deleteSchedule(s.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-5 py-3 rounded-xl font-bold"
                    >
                      Өчүрүү
                    </button>
                  </div>
                </div>

                <div className="bg-blue-600/30 border border-blue-400/30 px-5 py-3 rounded-2xl font-bold">
                  {s.classroom?.name}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}