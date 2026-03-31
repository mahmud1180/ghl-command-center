"use client";

import type { SubAccountHealth } from "@/types/ghl";
import HealthBadge from "./HealthBadge";
import {
  Users,
  DollarSign,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
} from "lucide-react";

interface SubAccountRowProps {
  account: SubAccountHealth;
  onSelect?: (id: string) => void;
}

function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
  return `$${value}`;
}

function TrendIndicator({ value }: { value: number }) {
  if (value >= 0) {
    return (
      <span className="flex items-center gap-0.5 text-emerald-400 text-xs">
        <TrendingUp size={12} />+{value.toFixed(1)}%
      </span>
    );
  }
  return (
    <span className="flex items-center gap-0.5 text-red-400 text-xs">
      <TrendingDown size={12} />
      {value.toFixed(1)}%
    </span>
  );
}

export default function SubAccountRow({ account, onSelect }: SubAccountRowProps) {
  const { metrics, trends } = account;

  return (
    <div
      onClick={() => onSelect?.(account.subAccountId)}
      className="group grid grid-cols-[1fr_80px_120px_120px_100px_100px] gap-4 items-center px-5 py-4 bg-gray-900/50 hover:bg-gray-800/70 border border-gray-800 rounded-xl cursor-pointer transition-all"
    >
      {/* Name + Status */}
      <div className="flex items-center gap-3">
        <HealthBadge
          score={account.healthScore}
          status={account.healthStatus}
          size="sm"
        />
        <div>
          <p className="text-white font-medium text-sm group-hover:text-blue-400 transition-colors">
            {account.subAccountName}
          </p>
          <div className="flex items-center gap-2 mt-0.5">
            {account.churnRisk === "high" && (
              <span className="flex items-center gap-1 text-red-400 text-xs">
                <AlertTriangle size={10} /> Churn risk
              </span>
            )}
            {account.churnRisk === "medium" && (
              <span className="text-yellow-500 text-xs">Watch</span>
            )}
          </div>
        </div>
      </div>

      {/* Health Score */}
      <div className="text-center">
        <span
          className={`text-lg font-bold ${
            account.healthStatus === "excellent"
              ? "text-emerald-400"
              : account.healthStatus === "good"
              ? "text-blue-400"
              : account.healthStatus === "warning"
              ? "text-yellow-400"
              : "text-red-400"
          }`}
        >
          {account.healthScore}
        </span>
      </div>

      {/* Contacts */}
      <div className="flex items-center gap-2">
        <Users size={14} className="text-gray-500" />
        <div>
          <p className="text-white text-sm">{metrics.totalContacts.toLocaleString()}</p>
          <TrendIndicator value={trends.contactGrowth} />
        </div>
      </div>

      {/* Pipeline */}
      <div className="flex items-center gap-2">
        <DollarSign size={14} className="text-gray-500" />
        <div>
          <p className="text-white text-sm">{formatCurrency(metrics.pipelineValue)}</p>
          <TrendIndicator value={trends.opportunityGrowth} />
        </div>
      </div>

      {/* Revenue */}
      <div>
        <p className="text-emerald-400 text-sm font-medium">
          {formatCurrency(metrics.wonRevenue)}
        </p>
        <TrendIndicator value={trends.revenueGrowth} />
      </div>

      {/* Conversations */}
      <div className="flex items-center gap-2">
        <MessageSquare size={14} className="text-gray-500" />
        <p className="text-white text-sm">{metrics.conversationCount}</p>
      </div>
    </div>
  );
}
