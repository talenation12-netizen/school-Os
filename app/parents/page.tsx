"use client";

import AppLayout from "@/components/layout/AppLayout";

export default function ParentsPage() {
  return (
    <AppLayout
      title="Parents"
      subtitle="Manage parent profiles and contacts"
    >
      <div className="bg-white border rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">All Parents</h3>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
            + Add Parent
          </button>
        </div>

        <table className="w-full text-sm">
          <thead className="text-left text-slate-500">
            <tr>
              <th className="py-2">Name</th>
              <th>Phone</th>
              <th>Email</th>
              <th>Children</th>
            </tr>
          </thead>

          <tbody className="text-slate-700">
            <tr className="border-t">
              <td className="py-3">Mary Wanjiku</td>
              <td>+254 712 345 678</td>
              <td>mary@example.com</td>
              <td>2</td>
            </tr>

            <tr className="border-t">
              <td className="py-3">James Otieno</td>
              <td>+254 700 111 222</td>
              <td>james@example.com</td>
              <td>1</td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}