"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Menu,
  X,
  Home,
  ClipboardList,
  UserSquare2,
  Users,
  GraduationCap,
  BookOpen,
  CalendarDays,
  BarChart3,
} from "lucide-react";

const links = [
  { name: "Башкы бет", href: "/", icon: Home },
  { name: "Журнал", href: "/journal", icon: ClipboardList },
  { name: "Класс жетекчи", href: "/class-journal", icon: UserSquare2 },
  { name: "Окуучулар", href: "/students", icon: Users },
  { name: "Мугалимдер", href: "/teachers", icon: GraduationCap },
  { name: "Предметтер", href: "/subjects", icon: BookOpen },
  { name: "Жүгүртмө", href: "/schedules", icon: CalendarDays },
  { name: "Рейтинг", href: "/rating", icon: BarChart3 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ЖАБЫК КЕЗДЕГИ КНОПКА */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed left-5 top-5 z-[100] w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-[0_0_35px_rgba(37,99,235,0.6)]"
        >
          <Menu size={28} />
        </button>
      )}

      {/* DARK OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-[90]"
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed left-0 top-0 z-[110] h-screen w-[260px] bg-[#020814] border-r border-white/10 flex flex-col transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex-1 overflow-y-auto p-5">
          <div className="flex items-center justify-between mb-8 mt-2">
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shadow-[0_0_35px_rgba(37,99,235,0.55)]">
                <BookOpen size={32} />
              </div>

              <div className="leading-none">
                <h1 className="text-3xl font-black">SMART</h1>
                <h1 className="text-3xl font-black">SCHOOL</h1>
              </div>
            </div>

            <button
              onClick={() => setOpen(false)}
              className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center hover:bg-white/20"
            >
              <X size={22} />
            </button>
          </div>

          <div className="space-y-3">
            {links.map((link) => {
              const Icon = link.icon;
              const active = pathname === link.href;

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-4 px-5 py-4 rounded-2xl transition-all duration-300 font-bold text-[18px] ${
                    active
                      ? "bg-blue-600 text-white shadow-[0_0_30px_rgba(37,99,235,0.45)]"
                      : "bg-[#0b1420] text-white hover:bg-[#111d2d]"
                  }`}
                >
                  <Icon size={25} />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>
        </div>

        <div className="p-5 border-t border-white/10 bg-[#07111f]">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center">
              <Users size={22} />
            </div>

            <div>
              <h2 className="font-bold text-white">Админ</h2>
              <p className="text-sm text-slate-400">admin@gmail.com</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}