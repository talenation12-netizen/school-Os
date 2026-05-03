"use client";

import Sidebar from "@/components/Sidebar";
import { Bell } from "lucide-react";

export default function AppLayout({
  title,
  subtitle,
  children,
}: any) {
  return (
    <div className="flex h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 overflow-y-auto">
        {/* HEADER */}
        <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">
              {title}
            </h1>
            <p className="text-sm text-slate-500">{subtitle}</p>
          </div>

          <div className="flex items-center gap-4">
            <select className="border rounded-lg px-3 py-1 text-sm">
              <option>This Term</option>
            </select>

            <div className="relative">
              <Bell className="text-slate-600" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
                3
              </span>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <div className="p-6 space-y-6">{children}</div>
      </main>
    </div>
  );
}