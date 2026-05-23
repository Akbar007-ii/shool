"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function ClassJournalPage() {
  const [classrooms, setClassrooms] = useState<any[]>([]);
  const [subjects, setSubjects] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [classroomId, setClassroomId] = useState("");
  const [message, setMessage] = useState("");
  const [showQuarter, setShowQuarter] = useState(false);

  const gradeColor = (value: number) => {
    if (value == 5) return "bg-green-500 text-white";
    if (value == 4) return "bg-blue-500 text-white";
    if (value == 3) return "bg-yellow-400 text-black";
    return "bg-red-500 text-white";
  };

  const quarterGrade = (grades: any[]) => {
    if (!grades || grades.length === 0) return "-";
    const avg = grades.reduce((sum, g) => sum + Number(g.value), 0) / grades.length;
    if (avg >= 4.5) return 5;
    if (avg >= 3.5) return 4;
    if (avg >= 2.5) return 3;
    return 2;
  };

  const loadClassrooms = async () => {
    const data = await fetch("/api/classroom").then((r) => r.json());
    setClassrooms(data);
  };

  const loadJournal = async () => {
    if (!classroomId) {
      setMessage("Класс танда!");
      return;
    }

    const res = await fetch("/api/class-journal", {
      method: "POST",
      body: JSON.stringify({ classroomId }),
    });

    const data = await res.json();
    setStudents(data.students);
    setSubjects(data.subjects);
    setShowQuarter(false);
    setMessage(data.students.length === 0 ? "Бул класста окуучу жок" : "");
  };

  useEffect(() => {
    loadClassrooms();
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
            КЛАСС ЖЕТЕКЧИ ПАНЕЛИ
          </p>
          <h1 className="text-6xl font-black uppercase">
            Класс журналы
          </h1>
          <p className="text-slate-300 mt-4">
            Бардык предметтер боюнча окуучулардын бааларын көрүү жана чейрек чыгаруу.
          </p>
        </div>

        <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] p-8 shadow-2xl mb-8">
          {message && (
            <div className="mb-5 bg-yellow-400/20 border border-yellow-300/30 text-yellow-200 px-5 py-3 rounded-2xl">
              {message}
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-5">
            <select
              value={classroomId}
              onChange={(e) => setClassroomId(e.target.value)}
              className="bg-black/30 border border-white/20 text-white px-5 py-4 rounded-2xl outline-none focus:border-blue-400"
            >
              <option className="text-black" value="">Класс танда</option>
              {classrooms.map((c) => (
                <option className="text-black" key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <button
              onClick={loadJournal}
              className="bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-bold shadow-2xl shadow-blue-600/30"
            >
              Журнал ачуу
            </button>

            <button
              onClick={() => setShowQuarter(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-bold shadow-2xl shadow-purple-600/30"
            >
              Чейрек чыгаруу
            </button>
          </div>
        </div>

        <div className="bg-white/10 border border-white/20 backdrop-blur-xl rounded-[32px] shadow-2xl overflow-x-auto">
          <table className="min-w-[1000px] w-full border-collapse">
            <thead className="bg-blue-900/80 text-white">
              <tr>
                <th className="p-4 text-left">№</th>
                <th className="p-4 text-left">Окуучу</th>

                {subjects.map((s) => (
                  <th key={s.id} className="p-4 text-left">
                    {s.name}
                  </th>
                ))}

                {showQuarter && <th className="p-4 text-left">Чейрек</th>}
              </tr>
            </thead>

            <tbody>
              {students.length === 0 ? (
                <tr>
                  <td
                    colSpan={subjects.length + (showQuarter ? 3 : 2)}
                    className="p-10 text-center text-slate-400"
                  >
                    Класс тандап журнал ачыңыз
                  </td>
                </tr>
              ) : (
                students.map((student, index) => {
                  const allGrades = student.grades || [];

                  return (
                    <tr key={student.id} className="border-b border-white/10 hover:bg-white/10">
                      <td className="p-4">{index + 1}</td>

                      <td className="p-4 font-bold whitespace-nowrap">
                        {student.lastName} {student.firstName}
                      </td>

                      {subjects.map((subject) => {
                        const subjectGrades = allGrades.filter(
                          (g: any) => g.subjectId === subject.id
                        );

                        return (
                          <td key={subject.id} className="p-4">
                            {subjectGrades.length > 0 ? (
                              <div className="flex gap-2 flex-wrap">
                                {subjectGrades.map((g: any) => (
                                  <span
                                    key={g.id}
                                    className={`px-3 py-1 rounded-lg font-bold ${gradeColor(g.value)}`}
                                  >
                                    {g.value}
                                  </span>
                                ))}
                              </div>
                            ) : (
                              <span className="text-slate-500">-</span>
                            )}
                          </td>
                        );
                      })}

                      {showQuarter && (
                        <td className="p-4">
                          <span className="bg-purple-600 text-white px-4 py-2 rounded-xl font-bold">
                            {quarterGrade(allGrades)}
                          </span>
                        </td>
                      )}
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}