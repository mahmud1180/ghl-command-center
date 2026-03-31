"use client";

import type { SubAccountHealth } from "@/types/ghl";
import { AlertTriangle, Clock, TrendingDown, ArrowRight } from "lucide-react";
import { generateRecommendations } from "@/lib/health-scoring";

interface ChurnAlertsProps {
  accounts: SubAccountHealth[];
}

export default function ChurnAlerts({ accounts }: ChurnAlertsProps) {
  const atRisk = accounts
    .filter((a) => a.churnRisk === "high" || a.churnRisk === "medium")
    .sort((a, b) => a.healthScore - b.healthScore);

  if (atRisk.length === 0) {
    return (
      <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
        <h3 className="text-white font-semibold mb-4">Churn Alerts</h3>
        <div className="text-center py-8 text-gray-500">
          <p>All accounts healthy. No churn risks detected.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
      <div className="flex items-center gap-2 mb-4">
        <AlertTriangle className="text-red-400" size={18} />
        <h3 className="text-white font-semibold">
          Churn Alerts ({atRisk.length})
        </h3>
      </div>
      <div className="space-y-3">
        {atRisk.map((account) => {
          const recs = generateRecommendations(account);
          return (
            <div
              key={account.subAccountId}
              className={`p-4 rounded-lg border ${
                account.churnRisk === "high"
                  ? "bg-red-500/5 border-red-500/20"
                  : "bg-yellow-500/5 border-yellow-500/20"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium text-sm">
                  {account.subAccountName}
                </span>
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    account.churnRisk === "high"
                      ? "bg-red-500/20 text-red-400"
                      : "bg-yellow-500/20 text-yellow-400"
                  }`}
                >
                  {account.churnRisk === "high" ? "High Risk" : "Watch"}
                </span>
              </div>

              <div className="flex items-center gap-4 text-xs text-gray-400 mb-2">
                <span className="flex items-center gap-1">
                  <TrendingDown size={10} />
                  Score: {account.healthScore}/100
                </span>
                {account.metrics.lastActivityDate && (
                  <span className="flex items-center gap-1">
                    <Clock size={10} />
                    Last active:{" "}
                    {Math.floor(
                      (Date.now() -
                        new Date(account.metrics.lastActivityDate).getTime()) /
                        (1000 * 60 * 60 * 24)
                    )}
                    d ago
                  </span>
                )}
              </div>

              <div className="mt-2">
                {recs.slice(0, 2).map((rec, i) => (
                  <p
                    key={i}
                    className="text-xs text-gray-400 flex items-start gap-1 mt-1"
                  >
                    <ArrowRight
                      size={10}
                      className="text-gray-600 mt-0.5 shrink-0"
                    />
                    {rec}
                  </p>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
