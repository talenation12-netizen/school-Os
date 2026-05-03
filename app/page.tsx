// "use client";

// import Sidebar from "@/components/Sidebar";
// import StatCard from "@/components/StatCard";
// import {
//   Bell,
//   Users,
//   DollarSign,
//   AlertTriangle,
//   GraduationCap,
//   TrendingUp,
// } from "lucide-react";

// import {
//   LineChart,
//   Line,
//   XAxis,
//   Tooltip,
//   ResponsiveContainer,
//   PieChart,
//   Pie,
//   Cell,
// } from "recharts";

// /* ================= DATA ================= */

// const feeTrend = [
//   { month: "Jan", collected: 200000, expected: 300000 },
//   { month: "Feb", collected: 350000, expected: 400000 },
//   { month: "Mar", collected: 500000, expected: 550000 },
//   { month: "Apr", collected: 650000, expected: 700000 },
//   { month: "May", collected: 800000, expected: 850000 },
//   { month: "Jun", collected: 950000, expected: 1000000 },
//   { month: "Jul", collected: 1200000, expected: 1300000 },
//   { month: "Aug", collected: 1400000, expected: 1500000 },
//   { month: "Sep", collected: 1350000, expected: 1450000 },
//   { month: "Oct", collected: 1600000, expected: 1700000 },
// ];

// const classFees = [
//   { name: "Form 1", value: 238500 },
//   { name: "Form 2", value: 265000 },
//   { name: "Form 3", value: 312000 },
//   { name: "Form 4", value: 289500 },
// ];

// const COLORS = ["#22c55e", "#3b82f6", "#8b5cf6", "#f59e0b"];

// const totalFees = classFees.reduce((sum, c) => sum + c.value, 0);

// /* ================= PAGE ================= */

// export default function Dashboard() {
//   return (
//     <div className="flex h-screen bg-slate-100">
//       <Sidebar />

//       <main className="flex-1 overflow-y-auto">
//         {/* HEADER */}
//         <header className="bg-white border-b px-6 py-4 flex justify-between items-center">
//           <div>
//             <h1 className="text-lg font-semibold text-slate-900">
//               Good morning, Dennis 👋
//             </h1>
//             <p className="text-sm text-slate-500">
//               Here's what's happening at Bright Future Academy today.
//             </p>
//           </div>

//           <div className="flex items-center gap-4">
//             <select className="border rounded-lg px-3 py-1 text-sm">
//               <option>This Term</option>
//             </select>

//             <div className="relative">
//               <Bell className="text-slate-600" />
//               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">
//                 3
//               </span>
//             </div>
//           </div>
//         </header>

//         {/* CONTENT */}
//         <div className="p-6 space-y-6">
//           {/* STAT CARDS */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
//             <StatCard title="Fees Collected" value="KSh 1.24M" trend="+18.6%" icon={<DollarSign />} />
//             <StatCard title="Students" value="1,248" trend="+5" icon={<Users />} />
//             <StatCard title="Fee Balance" value="KSh 287k" trend="-12.4%" negative icon={<AlertTriangle />} />
//             <StatCard title="Attendance" value="93.7%" trend="+2.1%" icon={<GraduationCap />} />
//             <StatCard title="Revenue" value="KSh 612k" trend="+15.3%" icon={<TrendingUp />} />
//           </div>

//           {/* MAIN GRID */}
//           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
//             {/* LEFT: LINE CHART */}
//             <div className="lg:col-span-2 bg-white border rounded-xl p-6">
//               <h3 className="font-semibold mb-4 text-slate-800">
//                 Fee Collection Overview
//               </h3>

//               <div className="h-56">
//                 <ResponsiveContainer width="100%" height="100%">
//                   <LineChart data={feeTrend}>
//                     <XAxis dataKey="month" stroke="#94a3b8" />
//                     <Tooltip />

//                     {/* COLLECTED */}
//                     <Line
//                       type="monotone"
//                       dataKey="collected"
//                       stroke="#16a34a"
//                       strokeWidth={3}
//                       dot={false}
//                     />

//                     {/* EXPECTED */}
//                     <Line
//                       type="monotone"
//                       dataKey="expected"
//                       stroke="#94a3b8"
//                       strokeWidth={2}
//                       strokeDasharray="6 6"
//                       dot={false}
//                     />
//                   </LineChart>
//                 </ResponsiveContainer>
//               </div>

//               {/* LEGEND */}
//               <div className="flex gap-6 mt-4 text-xs text-slate-500">
//                 <div className="flex items-center gap-2">
//                   <span className="w-3 h-1 bg-green-600"></span>
//                   Collected
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <span className="w-3 h-1 border-t-2 border-dashed border-slate-400"></span>
//                   Expected
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT */}
//             <div className="space-y-6">
              
//               {/* PIE + LIST */}
//               <div className="bg-white border rounded-xl p-6">
//                 <h3 className="font-semibold mb-4 text-slate-800">
//                   Fee Collection by Class
//                 </h3>

//                 <div className="flex items-center gap-6">
                  
//                   {/* PIE */}
//                   <div className="relative w-32 h-32">
//                     <ResponsiveContainer width="100%" height="100%">
//                       <PieChart>
//                         <Pie
//                           data={classFees}
//                           dataKey="value"
//                           innerRadius={40}
//                           outerRadius={60}
//                         >
//                           {classFees.map((_, i) => (
//                             <Cell key={i} fill={COLORS[i]} />
//                           ))}
//                         </Pie>
//                       </PieChart>
//                     </ResponsiveContainer>

//                     {/* TOTAL */}
//                     <div className="absolute inset-0 flex items-center justify-center text-xs font-semibold text-slate-700 text-center">
//                       KSh {(totalFees / 1000000).toFixed(2)}M
//                     </div>
//                   </div>

//                   {/* LIST */}
//                   <div className="flex-1 space-y-2 text-sm">
//                     {classFees.map((c, i) => {
//                       const percent = ((c.value / totalFees) * 100).toFixed(0);

//                       return (
//                         <div key={i} className="flex justify-between text-slate-700">
//                           <span className="flex items-center gap-2">
//                             <span
//                               className="w-2 h-2 rounded-full"
//                               style={{ background: COLORS[i] }}
//                             />
//                             {c.name}
//                           </span>

//                           <span>
//                             KSh {c.value.toLocaleString()} ({percent}%)
//                           </span>
//                         </div>
//                       );
//                     })}
//                   </div>
//                 </div>
//               </div>

//               {/* ALERTS */}
//               <div className="bg-white border rounded-xl p-6">
//                 <h3 className="font-semibold mb-4 text-slate-800">
//                   Alerts & Reminders
//                 </h3>

//                 <ul className="space-y-3 text-sm text-slate-700">
//                   <li>⚠️ 56 students have fee balances</li>
//                   <li>📅 3 events happening this week</li>
//                 </ul>
//               </div>

//             </div>
//           </div>
//         </div>
//       </main>
//     </div>
//   );
// }











export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>School OS is Running 🚀</h1>
      <p>Deployment successful</p>
    </div>
  );
}