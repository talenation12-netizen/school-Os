"use client";

import AppLayout from "@/components/layout/AppLayout";

export default function ReportsPage() {
  return (
    <AppLayout
      title="Reports"
      subtitle="Generate and export school reports"
    >
      <div className="bg-white border rounded-xl p-6">
        <h3 className="font-semibold mb-4">Generate Reports</h3>

        <div className="grid grid-cols-2 gap-4">
          <button className="border rounded-lg py-3 hover:bg-slate-50">
            Fee Report
          </button>

          <button className="border rounded-lg py-3 hover:bg-slate-50">
            Attendance Report
          </button>

          <button className="border rounded-lg py-3 hover:bg-slate-50">
            Student Report
          </button>

          <button className="border rounded-lg py-3 hover:bg-slate-50">
            Performance Report
          </button>
        </div>
      </div>
    </AppLayout>
  );
}