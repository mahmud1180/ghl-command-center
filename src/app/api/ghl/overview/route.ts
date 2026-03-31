import { NextRequest, NextResponse } from "next/server";
import { getSubAccounts, getSubAccountMetrics } from "@/lib/ghl-api";
import {
  buildSubAccountHealth,
} from "@/lib/health-scoring";
import type { AgencyOverview } from "@/types/ghl";

export async function GET(req: NextRequest) {
  const token = req.cookies.get("ghl_access_token")?.value;
  const companyId = req.cookies.get("ghl_company_id")?.value;

  if (!token || !companyId) {
    return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
  }

  try {
    const subAccounts = await getSubAccounts(token, companyId);

    // Fetch metrics for all sub-accounts in parallel (batched for rate limits)
    const batchSize = 10; // 100 req per 10s limit
    const healthData = [];

    for (let i = 0; i < subAccounts.length; i += batchSize) {
      const batch = subAccounts.slice(i, i + batchSize);
      const batchResults = await Promise.all(
        batch.map(async (sa) => {
          try {
            const metrics = await getSubAccountMetrics(token, sa.id);
            return buildSubAccountHealth(sa.id, sa.name, {
              ...metrics,
              activeWorkflows: 0,
              lastActivityDate: new Date().toISOString(),
            });
          } catch {
            // Return minimal health data on error
            return buildSubAccountHealth(sa.id, sa.name, {
              totalContacts: 0,
              newContactsLast30d: 0,
              totalOpportunities: 0,
              openOpportunities: 0,
              wonOpportunities: 0,
              lostOpportunities: 0,
              pipelineValue: 0,
              wonRevenue: 0,
              conversationCount: 0,
              activeWorkflows: 0,
            });
          }
        })
      );
      healthData.push(...batchResults);
    }

    const overview: AgencyOverview = {
      totalSubAccounts: healthData.length,
      totalContacts: healthData.reduce(
        (s, h) => s + h.metrics.totalContacts,
        0
      ),
      totalPipelineValue: healthData.reduce(
        (s, h) => s + h.metrics.pipelineValue,
        0
      ),
      totalWonRevenue: healthData.reduce(
        (s, h) => s + h.metrics.wonRevenue,
        0
      ),
      avgHealthScore: Math.round(
        healthData.reduce((s, h) => s + h.healthScore, 0) /
          (healthData.length || 1)
      ),
      criticalAccounts: healthData.filter(
        (h) => h.healthStatus === "critical"
      ).length,
      warningAccounts: healthData.filter((h) => h.healthStatus === "warning")
        .length,
      goodAccounts: healthData.filter((h) => h.healthStatus === "good").length,
      excellentAccounts: healthData.filter(
        (h) => h.healthStatus === "excellent"
      ).length,
      churnRiskHigh: healthData.filter((h) => h.churnRisk === "high").length,
      subAccounts: healthData,
    };

    return NextResponse.json(overview);
  } catch (error) {
    console.error("Overview fetch error:", error);
    return NextResponse.json(
      { error: "Failed to fetch agency data" },
      { status: 500 }
    );
  }
}
