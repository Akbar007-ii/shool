"use client";
import React, { useState, useEffect } from "react";

// Маалыматтардын типтерин (TypeScript интерфейс) аныктап алабыз
interface Grade {
  id: number;
  value: string;
  lessonId: number;
}

interface Student {
  id: number;
  firstName: string;
  lastName: string;
  grades: Grade[];
}

interface Lesson {
  id: number;
  date: string;
  topic: string;
}

export default function JournalPage() {
  // Абалдарды башкаруу (States)
  const [classrooms, setClassrooms] = useState<{ id: number; name: string }[]>([]);
  const [subjects, setSubjects] = useState<{ id: number; name: string }[]>([]);
  
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");
  
  const [students, setStudents] = useState<Student[]>([]);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isJournalOpen, setIsJournalOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  // 1. Баракча ачылганда базадагы бардык Класстарды жана Предметтерди тартабыз
  useEffect(() => {
    async function fetchSetupData() {
      try {
        // Сиздин долбоордогу даяр класстар жана предметтер API'леринен маалымат алабыз
        const classRes = await fetch("/api/classroom");
        const subjectRes = await fetch("/api/subject");
        
        if (classRes.ok) setClassrooms(await classRes.json());
        if (subjectRes.ok) setSubjects(await subjectRes.json());
      } catch (err) {
        console.error("Тандоо маалыматтарын алууда ката кетти", err);
      }
    }
    fetchSetupData();
  }, []);

  // 2. "Журналды ачуу" баскычын басканда окуучуларды жана бааларды тартабыз
  const handleOpenJournal = async () => {
    if (!selectedClass || !selectedSubject) {
      alert("Сураныч, класс жана предметти тандаңыз!");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/journal?classroomId=${selectedClass}&subjectId=${selectedSubject}`);
      if (res.ok) {
        const data = await res.json();
        setStudents(data.students);
        setLessons(data.lessons);
        setIsJournalOpen(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // 3. Мугалим баа койгондо же өзгөрткөндө базага жөнөтүүчү функция
  const handleGradeChange = async (studentId: number, lessonId: number, value: string) => {
    try {
      await fetch("/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          lessonId,
          subjectId: parseInt(selectedSubject),
          teacherId: 1, // Азырынча убактылуу 1-мугалим (кийин логинге жараша өзгөрөт)
          value: value,
          quarter: 1,   // Азырынча 1-чейрек
        }),
      });
    } catch (err) {
      console.error("Бааны сактоодо ката кетти", err);
    }
  };

  return (
    <div 
      className="p-6 min-h-screen text-slate-100 font-sans relative bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1600')` }}
    >
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-0"></div>

      <div className="relative z-10 max-w-6xl mx-auto space-y-6">
        
        {/* БАШКЫ СӨЗ */}
        <div className="flex items-center space-x-3 mb-2">
          <span className="text-3xl">📖</span>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Мугалимдин электрондук журналы
          </h1>
        </div>

        {/* 1. ҮСТҮНКҮ ПАНЕЛЬ: Класс жана Предмет тандоо */}
        <div className="bg-white/[0.04] backdrop-blur-md p-5 rounded-2xl border border-white/[0.08] shadow-2xl">
          <h2 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-4 flex items-center">
            <span className="w-2 h-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
            Журналды тууралоо
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Классты тандаңыз</label>
              <select 
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full bg-slate-900/60 border border-white/[0.1] rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="">Класс танда...</option>
                {classrooms.map((c) => (
                  <option key={c.id} value={c.id} className="bg-slate-900">{c.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Предметти тандаңыз</label>
              <select 
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full bg-slate-900/60 border border-white/[0.1] rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500"
              >
                <option value="">Предмет танда...</option>
                {subjects.map((s) => (
                  <option key={s.id} value={s.id} className="bg-slate-900">{s.name}</option>
                ))}
              </select>
            </div>

            <button 
              onClick={handleOpenJournal}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm p-3 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]"
            >
              {loading ? "Жүктөлүүдө..." : "Журналды ачуу"}
            </button>
          </div>
        </div>

        {/* 2. НЕГИЗГИ БӨЛҮМ: Журнал ачылганда гана көрүнөт */}
        {isJournalOpen ? (
          <div className="space-y-6 transition-all duration-500">
            
            {/* Окуучулардын тизмеси жана баалар ТАБЛИЦАСЫ */}
            <div className="bg-white/[0.04] backdrop-blur-md rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
              <div className="p-4 border-b border-white/[0.08] bg-white/[0.02]">
                <h3 className="font-bold text-base text-slate-200 flex items-center">
                  <span className="mr-2">📋</span> Окуучулардын тизмеси жана баалар
                </h3>
              </div>
              <div className="p-4 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-white/[0.08] text-slate-400 text-xs uppercase tracking-wider">
                      <th className="p-3 font-semibold">Окуучунун аты-жөнү</th>
                      {lessons.map((lesson) => (
                        <th key={lesson.id} className="p-3 font-semibold text-center w-20" title={lesson.topic}>
                          {new Date(lesson.date).toLocaleDateString("ru-RU", { day: "2-digit", month: "2-digit" })}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {students.map((student) => (
                      <tr key={student.id} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                        <td className="p-3 text-sm font-medium text-slate-200">
                          {student.lastName} {student.firstName}
                        </td>
                        {lessons.map((lesson) => {
                          // Окуучунун ушул сабакта алган баасын табабыз
                          const currentGrade = student.grades.find((g) => g.lessonId === lesson.id);
                          return (
                            <td key={lesson.id} className="p-2 text-center">
                              <input
                                type="text"
                                maxLength={2}
                                defaultValue={currentGrade ? currentGrade.value : ""}
                                onChange={(e) => handleGradeChange(student.id, lesson.id, e.target.value)}
                                className="w-10 h-10 text-center bg-slate-950/40 border border-white/[0.1] rounded-xl text-white focus:outline-none focus:border-blue-500 font-bold text-sm transition-all"
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        ) : (
          /* Бош абал */
          <div className="border border-dashed border-white/[0.08] rounded-2xl p-16 text-center bg-white/[0.01] backdrop-blur-sm">
            <span className="text-5xl block mb-4 animate-bounce">✨</span>
            <h3 className="text-slate-300 font-semibold mb-1">Журнал тандала элек</h3>
            <p className="text-slate-500 text-xs max-w-sm mx-auto">Журналды иштетүү үчүн жогорутан класс жана предметти тандап, "Журналды ачуу" баскычын басыңыз.</p>
          </div>
        )}

      </div>
    </div>
  );
}