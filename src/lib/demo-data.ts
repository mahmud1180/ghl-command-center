// Demo data for showcasing the dashboard without GHL API connection
import type { SubAccountHealth, AgencyOverview } from "@/types/ghl";

const DEMO_ACCOUNTS: SubAccountHealth[] = [
  {
    subAccountId: "loc_001",
    subAccountName: "Peak Dental Care",
    healthScore: 87,
    healthStatus: "excellent",
    churnRisk: "low",
    metrics: {
      totalContacts: 2341,
      newContactsLast30d: 156,
      totalOpportunities: 89,
      openOpportunities: 34,
      wonOpportunities: 41,
      lostOpportunities: 14,
      pipelineValue: 127500,
      wonRevenue: 89200,
      conversationCount: 234,
      avgResponseTime: 4.2,
      lastActivityDate: new Date().toISOString(),
      activeWorkflows: 12,
    },
    trends: {
      contactGrowth: 12.3,
      opportunityGrowth: 8.5,
      revenueGrowth: 15.2,
      conversationGrowth: 6.1,
    },
  },
  {
    subAccountId: "loc_002",
    subAccountName: "Iron Fitness Studio",
    healthScore: 72,
    healthStatus: "good",
    churnRisk: "low",
    metrics: {
      totalContacts: 1567,
      newContactsLast30d: 89,
      totalOpportunities: 56,
      openOpportunities: 23,
      wonOpportunities: 22,
      lostOpportunities: 11,
      pipelineValue: 45600,
      wonRevenue: 34800,
      conversationCount: 167,
      avgResponseTime: 8.7,
      lastActivityDate: new Date(Date.now() - 86400000).toISOString(),
      activeWorkflows: 8,
    },
    trends: {
      contactGrowth: 5.7,
      opportunityGrowth: 3.2,
      revenueGrowth: 7.8,
      conversationGrowth: -2.1,
    },
  },
  {
    subAccountId: "loc_003",
    subAccountName: "Sunrise Realty Group",
    healthScore: 91,
    healthStatus: "excellent",
    churnRisk: "low",
    metrics: {
      totalContacts: 4521,
      newContactsLast30d: 312,
      totalOpportunities: 145,
      openOpportunities: 67,
      wonOpportunities: 58,
      lostOpportunities: 20,
      pipelineValue: 892000,
      wonRevenue: 1240000,
      conversationCount: 456,
      avgResponseTime: 2.1,
      lastActivityDate: new Date().toISOString(),
      activeWorkflows: 18,
    },
    trends: {
      contactGrowth: 18.9,
      opportunityGrowth: 14.3,
      revenueGrowth: 22.1,
      conversationGrowth: 11.5,
    },
  },
  {
    subAccountId: "loc_004",
    subAccountName: "AutoPro Detailing",
    healthScore: 43,
    healthStatus: "warning",
    churnRisk: "medium",
    metrics: {
      totalContacts: 678,
      newContactsLast30d: 12,
      totalOpportunities: 23,
      openOpportunities: 5,
      wonOpportunities: 8,
      lostOpportunities: 10,
      pipelineValue: 8900,
      wonRevenue: 12400,
      conversationCount: 34,
      avgResponseTime: 24.5,
      lastActivityDate: new Date(Date.now() - 86400000 * 5).toISOString(),
      activeWorkflows: 3,
    },
    trends: {
      contactGrowth: -2.1,
      opportunityGrowth: -8.3,
      revenueGrowth: -5.4,
      conversationGrowth: -15.2,
    },
  },
  {
    subAccountId: "loc_005",
    subAccountName: "Bella Med Spa",
    healthScore: 78,
    healthStatus: "good",
    churnRisk: "low",
    metrics: {
      totalContacts: 1890,
      newContactsLast30d: 134,
      totalOpportunities: 78,
      openOpportunities: 31,
      wonOpportunities: 35,
      lostOpportunities: 12,
      pipelineValue: 67800,
      wonRevenue: 52300,
      conversationCount: 198,
      avgResponseTime: 5.8,
      lastActivityDate: new Date().toISOString(),
      activeWorkflows: 9,
    },
    trends: {
      contactGrowth: 7.1,
      opportunityGrowth: 4.6,
      revenueGrowth: 9.3,
      conversationGrowth: 3.8,
    },
  },
  {
    subAccountId: "loc_006",
    subAccountName: "QuickFix Plumbing",
    healthScore: 28,
    healthStatus: "critical",
    churnRisk: "high",
    metrics: {
      totalContacts: 234,
      newContactsLast30d: 3,
      totalOpportunities: 12,
      openOpportunities: 1,
      wonOpportunities: 4,
      lostOpportunities: 7,
      pipelineValue: 2100,
      wonRevenue: 5600,
      conversationCount: 8,
      avgResponseTime: 48.0,
      lastActivityDate: new Date(Date.now() - 86400000 * 12).toISOString(),
      activeWorkflows: 1,
    },
    trends: {
      contactGrowth: -12.5,
      opportunityGrowth: -25.0,
      revenueGrowth: -18.3,
      conversationGrowth: -40.2,
    },
  },
  {
    subAccountId: "loc_007",
    subAccountName: "TrueNorth Insurance",
    healthScore: 65,
    healthStatus: "good",
    churnRisk: "low",
    metrics: {
      totalContacts: 3456,
      newContactsLast30d: 98,
      totalOpportunities: 112,
      openOpportunities: 45,
      wonOpportunities: 42,
      lostOpportunities: 25,
      pipelineValue: 234000,
      wonRevenue: 178000,
      conversationCount: 287,
      avgResponseTime: 11.3,
      lastActivityDate: new Date(Date.now() - 86400000 * 2).toISOString(),
      activeWorkflows: 7,
    },
    trends: {
      contactGrowth: 2.8,
      opportunityGrowth: 1.2,
      revenueGrowth: 3.5,
      conversationGrowth: -1.0,
    },
  },
  {
    subAccountId: "loc_008",
    subAccountName: "Greenscape Landscaping",
    healthScore: 55,
    healthStatus: "warning",
    churnRisk: "medium",
    metrics: {
      totalContacts: 890,
      newContactsLast30d: 34,
      totalOpportunities: 34,
      openOpportunities: 12,
      wonOpportunities: 11,
      lostOpportunities: 11,
      pipelineValue: 18900,
      wonRevenue: 15600,
      conversationCount: 56,
      avgResponseTime: 18.2,
      lastActivityDate: new Date(Date.now() - 86400000 * 4).toISOString(),
      activeWorkflows: 4,
    },
    trends: {
      contactGrowth: 3.8,
      opportunityGrowth: -3.2,
      revenueGrowth: 1.1,
      conversationGrowth: -5.8,
    },
  },
];

export function getDemoOverview(): AgencyOverview {
  const accounts = DEMO_ACCOUNTS;
  return {
    totalSubAccounts: accounts.length,
    totalContacts: accounts.reduce((s, a) => s + a.metrics.totalContacts, 0),
    totalPipelineValue: accounts.reduce(
      (s, a) => s + a.metrics.pipelineValue,
      0
    ),
    totalWonRevenue: accounts.reduce((s, a) => s + a.metrics.wonRevenue, 0),
    avgHealthScore: Math.round(
      accounts.reduce((s, a) => s + a.healthScore, 0) / accounts.length
    ),
    criticalAccounts: accounts.filter((a) => a.healthStatus === "critical")
      .length,
    warningAccounts: accounts.filter((a) => a.healthStatus === "warning")
      .length,
    goodAccounts: accounts.filter((a) => a.healthStatus === "good").length,
    excellentAccounts: accounts.filter((a) => a.healthStatus === "excellent")
      .length,
    churnRiskHigh: accounts.filter((a) => a.churnRisk === "high").length,
    subAccounts: accounts,
  };
}

// Simulated historical data for charts
export function getDemoRevenueHistory(): {
  month: string;
  revenue: number;
  pipeline: number;
}[] {
  return [
    { month: "Oct", revenue: 98400, pipeline: 245000 },
    { month: "Nov", revenue: 112000, pipeline: 289000 },
    { month: "Dec", revenue: 134500, pipeline: 312000 },
    { month: "Jan", revenue: 156200, pipeline: 378000 },
    { month: "Feb", revenue: 178900, pipeline: 412000 },
    { month: "Mar", revenue: 198700, pipeline: 456000 },
  ];
}

export function getDemoContactGrowth(): {
  month: string;
  contacts: number;
  newContacts: number;
}[] {
  return [
    { month: "Oct", contacts: 11200, newContacts: 567 },
    { month: "Nov", contacts: 12100, newContacts: 634 },
    { month: "Dec", contacts: 12890, newContacts: 712 },
    { month: "Jan", contacts: 13780, newContacts: 789 },
    { month: "Feb", contacts: 14650, newContacts: 823 },
    { month: "Mar", contacts: 15577, newContacts: 838 },
  ];
}
