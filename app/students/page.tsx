"use client";

import AppLayout from "@/components/layout/AppLayout";
import { Users } from "lucide-react";

export default function StudentsPage() {
  return (
    <AppLayout
      title="Students"
      subtitle="Manage all students in your school"
    >
      <div className="bg-white border rounded-xl p-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">All Students</h3>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm">
            + Add Student
          </button>
        </div>

        <table className="w-full text-sm">
          <thead className="text-left text-slate-500">
            <tr>
              <th className="py-2">Name</th>
              <th>Class</th>
              <th>Parent</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t">
              <td className="py-3">John Kamau</td>
              <td>Form 1A</td>
              <td>Mary Kamau</td>
              <td className="text-green-600">Active</td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
}