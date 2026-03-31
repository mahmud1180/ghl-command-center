"use client";

interface HealthBadgeProps {
  score: number;
  status: "critical" | "warning" | "good" | "excellent";
  size?: "sm" | "md" | "lg";
}

const statusColors = {
  critical: { bg: "bg-red-500/20", text: "text-red-400", ring: "ring-red-500/30" },
  warning: { bg: "bg-yellow-500/20", text: "text-yellow-400", ring: "ring-yellow-500/30" },
  good: { bg: "bg-blue-500/20", text: "text-blue-400", ring: "ring-blue-500/30" },
  excellent: { bg: "bg-emerald-500/20", text: "text-emerald-400", ring: "ring-emerald-500/30" },
};

const sizeMap = {
  sm: "w-10 h-10 text-xs",
  md: "w-14 h-14 text-sm",
  lg: "w-20 h-20 text-lg",
};

export default function HealthBadge({ score, status, size = "md" }: HealthBadgeProps) {
  const colors = statusColors[status];
  return (
    <div
      className={`${sizeMap[size]} ${colors.bg} ${colors.text} ring-1 ${colors.ring} rounded-full flex items-center justify-center font-bold`}
    >
      {score}
    </div>
  );
}
