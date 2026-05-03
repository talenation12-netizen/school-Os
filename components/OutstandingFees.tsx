export default function OutstandingFees() {
  const students = [
    { name: "John Doe", class: "Form 4 Blue", amount: "KSh 45,000", status: "Overdue" },
    { name: "Jane Smith", class: "Form 2 Red", amount: "KSh 12,500", status: "Pending" },
    { name: "Alex Kamau", class: "Form 3 Green", amount: "KSh 28,000", status: "Overdue" },
    { name: "Sarah Chen", class: "Form 1 West", amount: "KSh 8,200", status: "Pending" },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-50 flex justify-between items-center">
        <h3 className="font-bold text-slate-800">Outstanding Fees</h3>
        <button className="text-xs text-blue-600 font-medium hover:underline">View All</button>
      </div>
      <table className="w-full text-left border-collapse">
        <thead className="bg-slate-50/50 text-[11px] uppercase tracking-wider text-slate-400 font-bold">
          <tr>
            <th className="px-6 py-3">Student Name</th>
            <th className="px-6 py-3">Class</th>
            <th className="px-6 py-3">Balance</th>
            <th className="px-6 py-3">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {students.map((student, i) => (
            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4 text-sm font-medium text-slate-700">{student.name}</td>
              <td className="px-6 py-4 text-sm text-slate-500">{student.class}</td>
              <td className="px-6 py-4 text-sm font-bold text-slate-800">{student.amount}</td>
              <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                  student.status === 'Overdue' ? 'bg-red-50 text-red-600' : 'bg-amber-50 text-amber-600'
                }`}>
                  {student.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
