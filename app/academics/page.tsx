"use client";

import AppLayout from "@/components/layout/AppLayout";

export default function AcademicsPage() {
  return (
    <AppLayout
      title="Academics"
      subtitle="Track subjects, performance, and grading"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

        {/* SUBJECTS */}
        <div className="bg-white border rounded-xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Subjects</h3>
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
              + Add Subject
            </button>
          </div>

          <ul className="space-y-3 text-sm text-slate-700">
            <li>Mathematics</li>
            <li>English</li>
            <li>Biology</li>
            <li>Chemistry</li>
            <li>Physics</li>
          </ul>
        </div>

        {/* PERFORMANCE */}
        <div className="bg-white border rounded-xl p-6">
          <h3 className="font-semibold mb-4">Top Performing Students</h3>

          <ul className="space-y-3 text-sm text-slate-700">
            <li>John Kamau — 89%</li>
            <li>Grace Kimani — 86%</li>
            <li>Brian Otieno — 84%</li>
          </ul>
        </div>

      </div>

      {/* GRADING TABLE */}
      <div className="bg-white border rounded-xl p-6">
        <h3 className="font-semibold mb-4">Recent Results</h3>

        <table className="w-full text-sm">
          <thead className="text-left text-slate-500">
            <tr>
              <th className="py-2">Student</th>
              <th>Subject</th>
              <th>Score</th>
              <th>Grade</th>
            </tr>
          </thead>

          <tbody className="text-slate-700">
            <tr className="border-t">
              <td className="py-3">John Kamau</td>
              <td>Math</td>
              <td>89%</td>
              <td className="text-green-600">A</td>
            </tr>

            <tr className="border-t">
              <td className="py-3">Grace Kimani</td>
              <td>English</td>
              <td>76%</td>
              <td className="text-blue-600">B+</td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}