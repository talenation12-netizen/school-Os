"use client";

import AppLayout from "@/components/layout/AppLayout";

export default function FeesPage() {
  return (
    <AppLayout
      title="Fees & Payments"
      subtitle="Track all school financial activity"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        <div className="bg-white border rounded-xl p-6">
          <h3 className="font-semibold mb-4">Recent Payments</h3>

          <ul className="space-y-3 text-sm">
            <li>Mary Wanjiku — KSh 12,500</li>
            <li>John Kamau — KSh 10,000</li>
            <li>Esther Njiru — KSh 15,000</li>
          </ul>
        </div>

        <div className="bg-white border rounded-xl p-6">
          <h3 className="font-semibold mb-4">Outstanding Balances</h3>

          <ul className="space-y-3 text-sm text-red-500">
            <li>Peter Mwangi — KSh 18,500</li>
            <li>Grace Kimani — KSh 15,000</li>
          </ul>
        </div>

      </div>
    </AppLayout>
  );
}