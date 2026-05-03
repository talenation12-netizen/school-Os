"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  LayoutDashboard,
  Users,
  UserCircle,
  CreditCard,
  BookOpen,
  CalendarCheck,
  FileText,
  Settings,
  ShieldCheck,
  LogOut,
  Bell,
  ChevronRight,
} from "lucide-react";

const menuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/" },
  { icon: Users, label: "Students", href: "/students" },
  { icon: UserCircle, label: "Parents", href: "/parents" },
  { icon: CreditCard, label: "Fees & Payments", href: "/fees" },
  { icon: BookOpen, label: "Academics", href: "/academics" },
  { icon: CalendarCheck, label: "Attendance", href: "/attendance" },
  { icon: FileText, label: "Reports", href: "/reports" },
  { icon: Settings, label: "Settings", href: "/settings" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-72 bg-[#111827] text-slate-400 flex flex-col h-screen p-6 shrink-0 border-r border-slate-800">
      
      {/* LOGO */}
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
          <span className="text-white font-black text-xl italic">B</span>
        </div>
        <div>
          <h2 className="text-white font-bold">Bright Future</h2>
          <p className="text-[10px] uppercase text-slate-500 font-bold">Academy</p>
        </div>
      </div>

      {/* NAV */}
      <nav className="flex-1 space-y-1 overflow-y-auto pr-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-800 hover:text-slate-200"
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-sm font-semibold">{item.label}</span>
              </div>

              {isActive && <ChevronRight size={14} className="opacity-50" />}
            </Link>
          );
        })}
      </nav>

      {/* BOTTOM */}
      <div className="mt-auto pt-6 space-y-6">
        
        {/* SECURITY */}
        <div className="bg-slate-800/40 p-5 rounded-2xl border border-slate-700/50">
          <div>
            <div className="bg-blue-500/20 w-10 h-10 rounded-xl flex items-center justify-center mb-3">
              <ShieldCheck className="text-blue-400" size={22} />
            </div>
            <p className="text-xs text-white font-bold mb-1">Data Secure</p>
            <p className="text-[10px] text-slate-500 mb-4">
              End-to-end encrypted records.
            </p>

            <button className="text-[10px] font-bold text-blue-400 flex items-center gap-1">
              Security Log <ChevronRight size={10} />
            </button>
          </div>
        </div>

        {/* USER */}
        <div className="flex items-center justify-between bg-slate-900/50 p-3 rounded-2xl border border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-xs">
              DM
            </div>
            <div>
              <span className="text-sm font-bold text-white">Dennis M.</span>
              <p className="text-[10px] text-slate-500">Admin</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button className="p-2 hover:bg-slate-800 rounded-lg">
              <Bell size={18} className="text-slate-500 hover:text-blue-400" />
            </button>

            <button className="p-2 hover:bg-rose-500/10 rounded-lg">
              <LogOut size={18} className="text-slate-500 hover:text-rose-500" />
            </button>
          </div>
        </div>

      </div>
    </aside>
  );
}