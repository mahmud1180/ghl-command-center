"use client";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

interface HealthDistributionProps {
  excellent: number;
  good: number;
  warning: number;
  critical: number;
}

const COLORS = {
  Excellent: "#10b981",
  Good: "#3b82f6",
  Warning: "#eab308",
  Critical: "#ef4444",
};

export default function HealthDistribution({
  excellent,
  good,
  warning,
  critical,
}: HealthDistributionProps) {
  const data = [
    { name: "Excellent", value: excellent },
    { name: "Good", value: good },
    { name: "Warning", value: warning },
    { name: "Critical", value: critical },
  ].filter((d) => d.value > 0);

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
      <h3 className="text-white font-semibold mb-4">Account Health</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={4}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell
                key={entry.name}
                fill={COLORS[entry.name as keyof typeof COLORS]}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "#111827",
              border: "1px solid #374151",
              borderRadius: "8px",
              color: "#fff",
            }}
          />
          <Legend
            formatter={(value) => (
              <span style={{ color: "#9ca3af", fontSize: 12 }}>{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
