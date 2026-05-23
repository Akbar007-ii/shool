"use client";

import { useEffect, useState } from "react";

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [selectedClassroomId, setSelectedClassroomId] = useState("");

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [classroomId, setClassroomId] = useState("");
  const [openClass, setOpenClass] = useState(false);

  const loadData = async () => {
    const s = await fetch("/api/student").then((r) => r.json());
    const c = await fetch("/api/classroom").then((r) => r.json());

    setStudents(s);
    setClassrooms(c);
  };

  const addStudent = async () => {
    if (!firstName || !lastName || !classroomId) {
      alert("Фамилия, аты жана класс керек");
      return;
    }

    await fetch("/api/student", {
      method: "POST",
      body: JSON.stringify({
        firstName,
        lastName,
        classroomId,
      }),
    });

    setFirstName("");
    setLastName("");
    setClassroomId("");
    loadData();
  };

  useEffect(() => {
    loadData();
  }, []);

  const selectedClassroom = classrooms.find(
    (c) => String(c.id) === String(selectedClassroomId)
  );

  const filteredStudents = selectedClassroomId
    ? students.filter((s) => String(s.classroomId) === String(selectedClassroomId))
    : [];

  return (
    <main className="min-h-screen bg-black text-white overflow-hidden">
      <div className="fixed inset-0 bg-gradient-to-br from-black via-blue-950 to-purple-950 opacity-90" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        <div className="mb-10">
          <p className="text-blue-300 font-semibold mb-3">
            ОКУУЧУЛАР БӨЛҮМҮ
          </p>

          <h1 className="text-7xl font-black uppercase leading-none">
            Окуучулар
          </h1>

          <p className="text-slate-300 mt-5 text-xl">
            Алгач классты тандаңыз, анан ошол класстын окуучулары чыгат
          </p>
        </div>

        <div className="relative z-50 overflow-visible bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl mb-10">
          <h2 className="text-3xl font-black mb-6">
             Жаңы окуучу кошуу
          </h2>

          <div className="grid md:grid-cols-4 gap-5">
            <input
              placeholder="Фамилия"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              className="bg-black/30 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder:text-slate-400 outline-none focus:border-blue-500"
            />

            <input
              placeholder="Аты"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              className="bg-black/30 border border-white/20 rounded-2xl px-5 py-4 text-white placeholder:text-slate-400 outline-none focus:border-blue-500"
            />

            <div className="relative">
              <button
                type="button"
                onClick={() => setOpenClass(!openClass)}
                className="w-full bg-black/30 border border-blue-500 rounded-2xl px-5 py-4 text-white flex justify-between items-center"
              >
                {classrooms.find((c) => String(c.id) === String(classroomId))
                  ?.name || "Класс танда"}

                <span>⌄</span>
              </button>

              {openClass && (
                <div className="absolute top-full left-0 z-[9999] mt-3 w-full bg-slate-900 border border-white/20 rounded-2xl overflow-hidden shadow-2xl">
                  {classrooms.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setClassroomId(String(c.id));
                        setOpenClass(false);
                      }}
                      className="w-full text-left px-5 py-4 hover:bg-blue-600 transition"
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={addStudent}
              className="bg-blue-600 hover:bg-blue-500 transition rounded-2xl font-bold text-xl"
            >
              Кошуу
            </button>
          </div>
        </div>

        <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl mb-10">
          <h2 className="text-3xl font-black mb-6">
             Класстар
          </h2>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {classrooms.map((c) => (
              <button
                key={c.id}
                onClick={() => setSelectedClassroomId(String(c.id))}
                className={`
                  rounded-3xl p-6 text-left border transition
                  ${
                    String(c.id) === String(selectedClassroomId)
                      ? "bg-blue-600 border-blue-300 shadow-2xl shadow-blue-600/30"
                      : "bg-black/30 border-white/10 hover:bg-white/10"
                  }
                `}
              >
                <p className="text-slate-300 text-sm">Класс</p>
                <h3 className="text-4xl font-black mt-2">{c.name}</h3>
                <p className="text-slate-300 mt-3">
                  {
                    students.filter(
                      (s) => String(s.classroomId) === String(c.id)
                    ).length
                  }{" "}
                  окуучу
                </p>
              </button>
            ))}
          </div>
        </div>

        <div className="relative z-10">
          <div className="mb-6">
            <p className="text-blue-300 font-semibold">
              {selectedClassroom
                ? `${selectedClassroom.name} классынын окуучулары`
                : "Класс тандаңыз"}
            </p>
          </div>

          {selectedClassroomId && filteredStudents.length === 0 && (
            <div className="bg-white/10 border border-white/10 rounded-[30px] p-8 text-slate-300">
              Бул класста азырынча окуучу жок
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {filteredStudents.map((s, index) => (
              <div
                key={s.id}
                className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-[32px] p-7 shadow-2xl hover:scale-[1.02] transition"
              >
                <p className="text-blue-300 mb-3 font-medium">
                  Окуучу №{index + 1}
                </p>

                <h2 className="text-4xl font-black leading-tight">
                  {s.lastName} {s.firstName}
                </h2>

                <p className="mt-6 text-xl text-slate-300">
                  Класс:
                  <span className="text-blue-400 font-bold ml-2">
                    {s.classroom?.name}
                  </span>
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
  