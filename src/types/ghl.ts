// GoHighLevel API Types

export interface GHLTokens {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  scope: string;
  locationId?: string;
  companyId?: string;
  userId?: string;
}

export interface SubAccount {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  website?: string;
  timezone?: string;
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  logoUrl?: string;
  settings?: Record<string, unknown>;
}

export interface Contact {
  id: string;
  locationId: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  tags?: string[];
  source?: string;
  dateAdded: string;
  lastActivity?: string;
}

export interface Opportunity {
  id: string;
  name: string;
  pipelineId: string;
  pipelineStageId: string;
  status: "open" | "won" | "lost" | "abandoned";
  monetaryValue?: number;
  contactId: string;
  locationId: string;
  createdAt: string;
  updatedAt: string;
}

export interface Pipeline {
  id: string;
  name: string;
  locationId: string;
  stages: PipelineStage[];
}

export interface PipelineStage {
  id: string;
  name: string;
  position: number;
}

export interface Conversation {
  id: string;
  locationId: string;
  contactId: string;
  type: string;
  lastMessageDate?: string;
  unreadCount?: number;
}

// Dashboard aggregation types

export interface SubAccountHealth {
  subAccountId: string;
  subAccountName: string;
  logoUrl?: string;
  healthScore: number; // 0-100
  healthStatus: "critical" | "warning" | "good" | "excellent";
  churnRisk: "high" | "medium" | "low";
  metrics: SubAccountMetrics;
  trends: MetricTrends;
}

export interface SubAccountMetrics {
  totalContacts: number;
  newContactsLast30d: number;
  totalOpportunities: number;
  openOpportunities: number;
  wonOpportunities: number;
  lostOpportunities: number;
  pipelineValue: number;
  wonRevenue: number;
  conversationCount: number;
  avgResponseTime?: number; // minutes
  lastActivityDate?: string;
  activeWorkflows: number;
}

export interface MetricTrends {
  contactGrowth: number; // percentage
  opportunityGrowth: number;
  revenueGrowth: number;
  conversationGrowth: number;
}

export interface AgencyOverview {
  totalSubAccounts: number;
  totalContacts: number;
  totalPipelineValue: number;
  totalWonRevenue: number;
  avgHealthScore: number;
  criticalAccounts: number;
  warningAccounts: number;
  goodAccounts: number;
  excellentAccounts: number;
  churnRiskHigh: number;
  subAccounts: SubAccountHealth[];
}

export interface ReportConfig {
  subAccountId: string;
  period: "weekly" | "monthly";
  includeMetrics: boolean;
  includeTrends: boolean;
  includeRecommendations: boolean;
  brandColor?: string;
  logoUrl?: string;
  agencyName?: string;
}
