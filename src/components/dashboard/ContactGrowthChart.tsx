"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface ContactGrowthChartProps {
  data: { month: string; contacts: number; newContacts: number }[];
}

export default function ContactGrowthChart({ data }: ContactGrowthChartProps) {
  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
      <h3 className="text-white font-semibold mb-4">Contact Growth</h3>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
          <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#111827",
              border: "1px solid #374151",
              borderRadius: "8px",
              color: "#fff",
            }}
          />
          <Legend />
          <Bar
            dataKey="contacts"
            fill="#3b82f6"
            name="Total Contacts"
            radius={[4, 4, 0, 0]}
          />
          <Bar
            dataKey="newContacts"
            fill="#8b5cf6"
            name="New (30d)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
