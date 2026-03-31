// Client Health Scoring Algorithm
// Scores each sub-account 0-100 based on activity, pipeline health, and engagement

import type {
  SubAccountMetrics,
  SubAccountHealth,
  MetricTrends,
} from "@/types/ghl";

interface HealthWeights {
  contactGrowth: number;
  pipelineActivity: number;
  winRate: number;
  conversationVolume: number;
  recency: number;
}

const WEIGHTS: HealthWeights = {
  contactGrowth: 20,
  pipelineActivity: 25,
  winRate: 25,
  conversationVolume: 15,
  recency: 15,
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

function scoreContactGrowth(metrics: SubAccountMetrics): number {
  if (metrics.totalContacts === 0) return 0;
  const growthRate = metrics.newContactsLast30d / metrics.totalContacts;
  // 5%+ monthly growth = perfect score
  return clamp(growthRate / 0.05, 0, 1) * 100;
}

function scorePipelineActivity(metrics: SubAccountMetrics): number {
  if (metrics.totalOpportunities === 0) return 0;
  const activeRate = metrics.openOpportunities / metrics.totalOpportunities;
  // 30-60% open is healthy
  if (activeRate >= 0.3 && activeRate <= 0.6) return 100;
  if (activeRate < 0.3) return (activeRate / 0.3) * 80;
  return Math.max(40, 100 - (activeRate - 0.6) * 200);
}

function scoreWinRate(metrics: SubAccountMetrics): number {
  const closed = metrics.wonOpportunities + metrics.lostOpportunities;
  if (closed === 0) return 50; // neutral if no data
  const winRate = metrics.wonOpportunities / closed;
  // 30%+ win rate = good, 50%+ = excellent
  return clamp(winRate / 0.5, 0, 1) * 100;
}

function scoreConversationVolume(metrics: SubAccountMetrics): number {
  // Baseline: at least 10 conversations per 100 contacts
  if (metrics.totalContacts === 0) return 0;
  const ratio = metrics.conversationCount / metrics.totalContacts;
  return clamp(ratio / 0.1, 0, 1) * 100;
}

function scoreRecency(metrics: SubAccountMetrics): number {
  if (!metrics.lastActivityDate) return 0;
  const daysSince = Math.floor(
    (Date.now() - new Date(metrics.lastActivityDate).getTime()) /
      (1000 * 60 * 60 * 24)
  );
  if (daysSince <= 1) return 100;
  if (daysSince <= 3) return 85;
  if (daysSince <= 7) return 65;
  if (daysSince <= 14) return 40;
  if (daysSince <= 30) return 20;
  return 5;
}

export function calculateHealthScore(metrics: SubAccountMetrics): number {
  const scores = {
    contactGrowth: scoreContactGrowth(metrics),
    pipelineActivity: scorePipelineActivity(metrics),
    winRate: scoreWinRate(metrics),
    conversationVolume: scoreConversationVolume(metrics),
    recency: scoreRecency(metrics),
  };

  const weighted =
    (scores.contactGrowth * WEIGHTS.contactGrowth +
      scores.pipelineActivity * WEIGHTS.pipelineActivity +
      scores.winRate * WEIGHTS.winRate +
      scores.conversationVolume * WEIGHTS.conversationVolume +
      scores.recency * WEIGHTS.recency) /
    100;

  return Math.round(clamp(weighted, 0, 100));
}

export function getHealthStatus(
  score: number
): "critical" | "warning" | "good" | "excellent" {
  if (score >= 80) return "excellent";
  if (score >= 60) return "good";
  if (score >= 35) return "warning";
  return "critical";
}

export function getChurnRisk(score: number): "high" | "medium" | "low" {
  if (score < 35) return "high";
  if (score < 60) return "medium";
  return "low";
}

export function buildSubAccountHealth(
  subAccountId: string,
  subAccountName: string,
  metrics: SubAccountMetrics,
  previousMetrics?: SubAccountMetrics,
  logoUrl?: string
): SubAccountHealth {
  const score = calculateHealthScore(metrics);

  const trends: MetricTrends = previousMetrics
    ? {
        contactGrowth: previousMetrics.totalContacts
          ? ((metrics.totalContacts - previousMetrics.totalContacts) /
              previousMetrics.totalContacts) *
            100
          : 0,
        opportunityGrowth: previousMetrics.totalOpportunities
          ? ((metrics.totalOpportunities -
              previousMetrics.totalOpportunities) /
              previousMetrics.totalOpportunities) *
            100
          : 0,
        revenueGrowth: previousMetrics.wonRevenue
          ? ((metrics.wonRevenue - previousMetrics.wonRevenue) /
              previousMetrics.wonRevenue) *
            100
          : 0,
        conversationGrowth: previousMetrics.conversationCount
          ? ((metrics.conversationCount - previousMetrics.conversationCount) /
              previousMetrics.conversationCount) *
            100
          : 0,
      }
    : { contactGrowth: 0, opportunityGrowth: 0, revenueGrowth: 0, conversationGrowth: 0 };

  return {
    subAccountId,
    subAccountName,
    logoUrl,
    healthScore: score,
    healthStatus: getHealthStatus(score),
    churnRisk: getChurnRisk(score),
    metrics,
    trends,
  };
}

// Generate AI-style recommendations based on health data
export function generateRecommendations(health: SubAccountHealth): string[] {
  const recs: string[] = [];
  const { metrics, healthScore } = health;

  if (metrics.totalContacts === 0) {
    recs.push("No contacts found — ensure lead capture forms and landing pages are active.");
  }

  if (metrics.newContactsLast30d === 0 && metrics.totalContacts > 0) {
    recs.push("Zero new contacts in 30 days — review ad campaigns and lead gen workflows.");
  }

  if (metrics.openOpportunities === 0 && metrics.totalContacts > 10) {
    recs.push("No open opportunities — contacts exist but aren't entering the pipeline. Check automation triggers.");
  }

  const closed = metrics.wonOpportunities + metrics.lostOpportunities;
  if (closed > 5) {
    const winRate = metrics.wonOpportunities / closed;
    if (winRate < 0.2) {
      recs.push(`Win rate is ${Math.round(winRate * 100)}% — review lead qualification criteria and sales process.`);
    }
  }

  if (metrics.conversationCount < 5 && metrics.totalContacts > 50) {
    recs.push("Low conversation volume relative to contact count — enable missed-call text-back and auto-follow-up workflows.");
  }

  if (healthScore < 35) {
    recs.push("CRITICAL: This account needs immediate attention. Schedule a client check-in within 48 hours.");
  }

  if (recs.length === 0) {
    recs.push("Account is performing well. Continue current strategy and monitor weekly.");
  }

  return recs;
}
