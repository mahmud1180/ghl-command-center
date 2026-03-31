import { NextRequest, NextResponse } from "next/server";
import { getDemoOverview } from "@/lib/demo-data";
import { generateRecommendations } from "@/lib/health-scoring";

// POST /api/reports/generate — Generate a client report (JSON format for now)
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { subAccountId, agencyName, period } = body;

    const overview = getDemoOverview();
    const account = overview.subAccounts.find(
      (a) => a.subAccountId === subAccountId
    );

    if (!account) {
      return NextResponse.json(
        { error: "Sub-account not found" },
        { status: 404 }
      );
    }

    const recommendations = generateRecommendations(account);
    const now = new Date();
    const periodStart = new Date(now);
    if (period === "monthly") {
      periodStart.setMonth(periodStart.getMonth() - 1);
    } else {
      periodStart.setDate(periodStart.getDate() - 7);
    }

    const report = {
      generatedAt: now.toISOString(),
      agencyName: agencyName || "Your Agency",
      period: {
        type: period || "monthly",
        start: periodStart.toISOString(),
        end: now.toISOString(),
      },
      account: {
        name: account.subAccountName,
        healthScore: account.healthScore,
        healthStatus: account.healthStatus,
      },
      metrics: {
        contacts: {
          total: account.metrics.totalContacts,
          new: account.metrics.newContactsLast30d,
          growth: `${account.trends.contactGrowth >= 0 ? "+" : ""}${account.trends.contactGrowth.toFixed(1)}%`,
        },
        pipeline: {
          totalValue: account.metrics.pipelineValue,
          open: account.metrics.openOpportunities,
          won: account.metrics.wonOpportunities,
          lost: account.metrics.lostOpportunities,
          winRate:
            account.metrics.wonOpportunities + account.metrics.lostOpportunities > 0
              ? `${Math.round(
                  (account.metrics.wonOpportunities /
                    (account.metrics.wonOpportunities +
                      account.metrics.lostOpportunities)) *
                    100
                )}%`
              : "N/A",
        },
        revenue: {
          won: account.metrics.wonRevenue,
          growth: `${account.trends.revenueGrowth >= 0 ? "+" : ""}${account.trends.revenueGrowth.toFixed(1)}%`,
        },
        engagement: {
          conversations: account.metrics.conversationCount,
          avgResponseTime: account.metrics.avgResponseTime
            ? `${account.metrics.avgResponseTime} min`
            : "N/A",
        },
      },
      recommendations,
      summary: generateSummary(account),
    };

    return NextResponse.json(report);
  } catch (error) {
    console.error("Report generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate report" },
      { status: 500 }
    );
  }
}

function generateSummary(account: ReturnType<typeof getDemoOverview>["subAccounts"][0]): string {
  const { healthScore, healthStatus, metrics, trends } = account;

  if (healthStatus === "excellent") {
    return `${account.subAccountName} is performing excellently with a health score of ${healthScore}/100. Revenue is up ${trends.revenueGrowth.toFixed(1)}% and the pipeline holds $${metrics.pipelineValue.toLocaleString()} in open opportunities. Keep up the current strategy.`;
  }

  if (healthStatus === "good") {
    return `${account.subAccountName} is in good health at ${healthScore}/100. Contact growth of ${trends.contactGrowth.toFixed(1)}% is solid. Focus on improving win rate and response times to push into excellent territory.`;
  }

  if (healthStatus === "warning") {
    return `${account.subAccountName} needs attention — health score is ${healthScore}/100. Key areas to address: ${
      trends.contactGrowth < 0 ? "declining contact growth" : ""
    }${trends.revenueGrowth < 0 ? ", revenue decline" : ""}. Recommend scheduling a strategy call this week.`;
  }

  return `URGENT: ${account.subAccountName} is in critical condition at ${healthScore}/100. Immediate action required to prevent churn. Schedule an emergency review call within 48 hours.`;
}
