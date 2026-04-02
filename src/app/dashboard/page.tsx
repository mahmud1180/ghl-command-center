"use client";

import { useState, useEffect } from "react";
import {
  Users,
  DollarSign,
  Activity,
  AlertTriangle,
  BarChart3,
  FileText,
  Loader2,
} from "lucide-react";
import StatCard from "@/components/dashboard/StatCard";
import SubAccountRow from "@/components/dashboard/SubAccountRow";
import RevenueChart from "@/components/dashboard/RevenueChart";
import HealthDistribution from "@/components/dashboard/HealthDistribution";
import ContactGrowthChart from "@/components/dashboard/ContactGrowthChart";
import ChurnAlerts from "@/components/dashboard/ChurnAlerts";
import {
  getDemoOverview,
  getDemoRevenueHistory,
  getDemoContactGrowth,
} from "@/lib/demo-data";
import type { AgencyOverview } from "@/types/ghl";

function formatCurrency(value: number): string {
  if (value >= 1000000) return `$${(value / 1000000).toFixed(1)}M`;
  if (value >= 1000) return `$${(value / 1000).toFixed(1)}K`;
  return `$${value}`;
}

export default function DashboardPage() {
  const [overview, setOverview] = useState<AgencyOverview>(getDemoOverview());
  const revenueHistory = getDemoRevenueHistory();
  const contactGrowth = getDemoContactGrowth();
  const [sortBy, setSortBy] = useState<"health" | "revenue" | "contacts">(
    "health"
  );
  const [filterStatus, setFilterStatus] = useState<string>("all");
  const [isDemo, setIsDemo] = useState(true);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/ghl/overview");
        if (res.ok) {
          const data = await res.json();
          setOverview(data);
          setIsDemo(false);
        }
      } catch {
        // Stay in demo mode
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const sorted = [...overview.subAccounts].sort((a, b) => {
    if (sortBy === "health") return b.healthScore - a.healthScore;
    if (sortBy === "revenue") return b.metrics.wonRevenue - a.metrics.wonRevenue;
    return b.metrics.totalContacts - a.metrics.totalContacts;
  });

  const filtered =
    filterStatus === "all"
      ? sorted
      : sorted.filter((a) => a.healthStatus === filterStatus);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <BarChart3 size={18} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold">GHL Command Center</h1>
              <p className="text-xs text-gray-500">
                Agency Intelligence Dashboard
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            {loading && <Loader2 size={16} className="text-gray-500 animate-spin" />}
            <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm transition-colors flex items-center gap-2">
              <FileText size={14} />
              Generate Reports
            </button>
            <div className="w-8 h-8 bg-gradient-to-br from-emerald-500 to-blue-500 rounded-full flex items-center justify-center text-xs font-bold">
              A
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-6 space-y-6">
        {/* Demo/Auth Banner */}
        {isDemo && (
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl px-5 py-3 flex items-center justify-between">
            <p className="text-blue-400 text-sm">
              Demo mode — Connect your GoHighLevel account to see real data
            </p>
            <a
              href="/api/auth/ghl"
              className="px-4 py-1.5 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium transition-colors"
            >
              Connect GHL
            </a>
          </div>
        )}

        {!isDemo && (
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-5 py-3 flex items-center justify-between">
            <p className="text-emerald-400 text-sm">
              Connected — Showing live data from your GoHighLevel account
            </p>
            <a
              href="/api/auth/ghl/disconnect"
              className="px-4 py-1.5 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm font-medium transition-colors text-gray-300"
            >
              Disconnect
            </a>
          </div>
        )}

        {/* Top Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Sub-Accounts"
            value={overview.totalSubAccounts}
            subtitle={`${overview.churnRiskHigh} at risk`}
            icon={Users}
            color="blue"
          />
          <StatCard
            title="Total Contacts"
            value={overview.totalContacts.toLocaleString()}
            trend={8.4}
            icon={Users}
            color="purple"
          />
          <StatCard
            title="Pipeline Value"
            value={formatCurrency(overview.totalPipelineValue)}
            trend={12.1}
            icon={DollarSign}
            color="yellow"
          />
          <StatCard
            title="Won Revenue"
            value={formatCurrency(overview.totalWonRevenue)}
            trend={15.2}
            icon={DollarSign}
            color="green"
          />
        </div>

        {/* Secondary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            title="Avg Health Score"
            value={overview.avgHealthScore}
            icon={Activity}
            color={overview.avgHealthScore >= 60 ? "green" : "yellow"}
          />
          <StatCard
            title="Excellent"
            value={overview.excellentAccounts}
            icon={Activity}
            color="green"
          />
          <StatCard
            title="Warning"
            value={overview.warningAccounts}
            icon={AlertTriangle}
            color="yellow"
          />
          <StatCard
            title="Critical"
            value={overview.criticalAccounts}
            icon={AlertTriangle}
            color="red"
          />
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <RevenueChart data={revenueHistory} />
          </div>
          <HealthDistribution
            excellent={overview.excellentAccounts}
            good={overview.goodAccounts}
            warning={overview.warningAccounts}
            critical={overview.criticalAccounts}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2">
            <ContactGrowthChart data={contactGrowth} />
          </div>
          <ChurnAlerts accounts={overview.subAccounts} />
        </div>

        {/* Sub-Accounts Table */}
        <div className="bg-gray-900/50 border border-gray-800 rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-white font-semibold">All Sub-Accounts</h3>
            <div className="flex items-center gap-2">
              {/* Filter */}
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="bg-gray-800 border border-gray-700 text-gray-300 text-xs rounded-lg px-3 py-1.5"
              >
                <option value="all">All Status</option>
                <option value="excellent">Excellent</option>
                <option value="good">Good</option>
                <option value="warning">Warning</option>
                <option value="critical">Critical</option>
              </select>
              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "health" | "revenue" | "contacts")
                }
                className="bg-gray-800 border border-gray-700 text-gray-300 text-xs rounded-lg px-3 py-1.5"
              >
                <option value="health">Sort by Health</option>
                <option value="revenue">Sort by Revenue</option>
                <option value="contacts">Sort by Contacts</option>
              </select>
            </div>
          </div>

          {/* Table Header */}
          <div className="grid grid-cols-[1fr_80px_120px_120px_100px_100px] gap-4 px-5 py-2 text-xs text-gray-500 font-medium uppercase tracking-wider">
            <span>Account</span>
            <span className="text-center">Score</span>
            <span>Contacts</span>
            <span>Pipeline</span>
            <span>Revenue</span>
            <span>Convos</span>
          </div>

          <div className="space-y-2 mt-2">
            {filtered.map((account) => (
              <SubAccountRow key={account.subAccountId} account={account} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
