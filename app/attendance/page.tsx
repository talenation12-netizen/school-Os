"use client";

import AppLayout from "@/components/layout/AppLayout";

export default function AttendancePage() {
  return (
    <AppLayout
      title="Attendance"
      subtitle="Monitor student attendance trends"
    >
      <div className="bg-white border rounded-xl p-6">
        <h3 className="font-semibold mb-4">Today’s Attendance</h3>

        <div className="text-4xl font-bold text-green-600">
          93.7%
        </div>

        <p className="text-sm text-slate-500 mt-2">
          +2.1% from last term
        </p>
      </div>
    </AppLayout>
  );
}