"use client";
import React, { useState } from "react";

export default function JournalPage() {
  const [isJournalOpen, setIsJournalOpen] = useState(false);

  return (
    <div 
      className="p-6 min-h-screen text-slate-100 font-sans relative bg-cover bg-center bg-no-repeat"
      // Артына кооз мектеп/класс сүрөтүн коебуз (unsplash'тен алынды, кааласаңыз өзүңүздүн сүрөттү койсоңуз болот)
      style={{ backgroundImage: `url('https://images.unsplash.com/photo-1580582932707-520aed937b7b?q=80&w=1600')` }}
    >
      {/* Сүрөттүн үстүн бир аз караңгылатуучу катмар (Overlay), тексттер жакшы окулушу үчүн */}
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm z-0"></div>

      {/* Бардык мазмун катмардын үстүндө болушу үчүн z-10 кылабыз */}
      <div className="relative z-10 max-w-6xl mx-auto space-y-6">
        
        {/* БАШКЫ СӨЗ */}
        <div className="flex items-center space-x-3 mb-2">
          <span className="text-3xl">📖</span>
          <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
            Мугалимдин электрондук журналы
          </h1>
        </div>

        {/* 1. ҮСТҮНКҮ ПАНЕЛЬ: Айнек эффекти (Glassmorphism) */}
        <div className="bg-white/[0.04] backdrop-blur-md p-5 rounded-2xl border border-white/[0.08] shadow-2xl">
          <h2 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-4 flex items-center">
            <span className="w-2 h-2 rounded-full bg-blue-500 mr-2 animate-pulse"></span>
            Журналды тууралоо
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
            
            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Классты тандаңыз</label>
              <select className="w-full bg-slate-900/60 border border-white/[0.1] rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all">
                <option className="bg-slate-900">Класс танда...</option>
                <option className="bg-slate-900">11-Б классы</option>
                <option className="bg-slate-900">9-А классы</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-400 mb-1.5">Предметти тандаңыз</label>
              <select className="w-full bg-slate-900/60 border border-white/[0.1] rounded-xl p-3 text-sm text-slate-200 focus:outline-none focus:border-blue-500 transition-all">
                <option className="bg-slate-900">Предмет танда...</option>
                <option className="bg-slate-900">Математика</option>
                <option className="bg-slate-900">Кыргыз тили</option>
              </select>
            </div>

            <button 
              onClick={() => setIsJournalOpen(true)}
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm p-3 rounded-xl transition-all shadow-lg shadow-blue-500/20 active:scale-[0.98]"
            >
              Журналды ачуу
            </button>
          </div>
        </div>

        {/* 2. НЕГИЗГИ БӨЛҮМ: Журнал ачылганда гана көрүнөт */}
        {isJournalOpen ? (
          <div className="space-y-6 transition-all duration-500">
            
            {/* Сабактын маалыматтары (Тунук айнек стилинде) */}
            <div className="bg-white/[0.02] backdrop-blur-md p-5 rounded-2xl border border-white/[0.05] grid grid-cols-1 md:grid-cols-3 gap-4 shadow-xl">
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Сабактын датасы</label>
                <input type="date" className="w-full bg-slate-900/40 border border-white/[0.08] rounded-xl p-2.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Сабактын темасы</label>
                <input type="text" placeholder="Мисалы: Сүйлөм мүчөлөрү" className="w-full bg-slate-900/40 border border-white/[0.08] rounded-xl p-2.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500 placeholder:text-slate-600" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Үй тапшырмасы</label>
                <input type="text" placeholder="Мисалы: 25-бет, 3-көнүгүү" className="w-full bg-slate-900/40 border border-white/[0.08] rounded-xl p-2.5 text-sm text-slate-200 focus:outline-none focus:border-blue-500 placeholder:text-slate-600" />
              </div>
            </div>

            {/* Окуучулардын тизмеси жана баалар */}
            <div className="bg-white/[0.04] backdrop-blur-md rounded-2xl border border-white/[0.08] shadow-2xl overflow-hidden">
              <div className="p-4 border-b border-white/[0.08] bg-white/[0.02]">
                <h3 className="font-bold text-base text-slate-200 flex items-center">
                  <span className="mr-2">📋</span> Окуучулардын тизмеси жана баалар
                </h3>
              </div>
              <div className="p-6">
                {/* Бул жерге кийинки кадамда базадан келген таблица түшөт */}
                <div className="text-center py-12 border border-dashed border-white/[0.08] rounded-xl bg-slate-950/20">
                  <span className="text-2xl block mb-2">📊</span>
                  <p className="text-slate-400 text-sm">Бул жерге окуучулардын баа коюучу кооз таблицасы жайгашат.</p>
                </div>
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