"use client";

export default function StatCard({ title, value, trend, negative, icon }: any) {
  return (
    <div className="bg-white border rounded-xl p-4 flex flex-col gap-3">
      
      <div className="flex items-center justify-between">
        <div className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 text-slate-600">
          {icon}
        </div>

        <span
          className={`text-xs px-2 py-1 rounded ${
            negative
              ? "bg-red-50 text-red-500"
              : "bg-green-50 text-green-600"
          }`}
        >
          {trend}
        </span>
      </div>

      <div>
        <p className="text-xs text-slate-500">{title}</p>
        <h2 className="text-lg font-semibold text-slate-900">{value}</h2>
      </div>
    </div>
  );
}