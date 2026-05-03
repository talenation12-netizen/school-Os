"use client"; // <--- VERY IMPORTANT

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

const data = [
  { name: 'Form 1', value: 238500, color: '#22C55E' },
  { name: 'Form 2', value: 265000, color: '#3B82F6' },
  { name: 'Form 3', value: 312000, color: '#F59E0B' },
  { name: 'Form 4', value: 289500, color: '#6366F1' },
];

// Ensure "default" is here
export default function FeeDonutChart() {
  return (
    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm h-64">
       <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={data} innerRadius={60} outerRadius={80} dataKey="value">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
       </ResponsiveContainer>
    </div>
  );
}
