// GoHighLevel API v2 Integration Layer

import type {
  GHLTokens,
  SubAccount,
  Contact,
  Opportunity,
  Pipeline,
  Conversation,
} from "@/types/ghl";

const GHL_BASE_URL = "https://services.leadconnectorhq.com";
const GHL_AUTH_URL = "https://marketplace.gohighlevel.com/oauth/chooselocation";
const GHL_TOKEN_URL = `${GHL_BASE_URL}/oauth/token`;
const API_VERSION = "2021-07-28";

// OAuth Configuration
export function getAuthorizationUrl(): string {
  const params = new URLSearchParams({
    response_type: "code",
    redirect_uri: process.env.GHL_REDIRECT_URI || "",
    client_id: process.env.GHL_CLIENT_ID || "",
    scope: [
      "locations.readonly",
      "contacts.readonly",
      "opportunities.readonly",
      "conversations.readonly",
      "calendars.readonly",
      "workflows.readonly",
    ].join(" "),
  });
  return `${GHL_AUTH_URL}?${params.toString()}`;
}

export async function exchangeCodeForTokens(
  code: string
): Promise<GHLTokens> {
  const res = await fetch(GHL_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GHL_CLIENT_ID || "",
      client_secret: process.env.GHL_CLIENT_SECRET || "",
      grant_type: "authorization_code",
      code,
      user_type: "Company",
      redirect_uri: process.env.GHL_REDIRECT_URI || "",
    }),
  });
  if (!res.ok) throw new Error(`Token exchange failed: ${res.status}`);
  return res.json();
}

export async function refreshAccessToken(
  refreshToken: string
): Promise<GHLTokens> {
  const res = await fetch(GHL_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_id: process.env.GHL_CLIENT_ID || "",
      client_secret: process.env.GHL_CLIENT_SECRET || "",
      grant_type: "refresh_token",
      refresh_token: refreshToken,
      user_type: "Company",
    }),
  });
  if (!res.ok) throw new Error(`Token refresh failed: ${res.status}`);
  return res.json();
}

// Generate location-level token from company token
export async function getLocationToken(
  companyToken: string,
  locationId: string
): Promise<GHLTokens> {
  const res = await fetch(`${GHL_BASE_URL}/oauth/locationToken`, {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: `Bearer ${companyToken}`,
      Version: API_VERSION,
    },
    body: new URLSearchParams({ companyId: locationId }),
  });
  if (!res.ok) throw new Error(`Location token failed: ${res.status}`);
  return res.json();
}

// API helper
async function ghlFetch<T>(
  path: string,
  token: string,
  params?: Record<string, string>
): Promise<T> {
  const url = new URL(`${GHL_BASE_URL}${path}`);
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  }
  const res = await fetch(url.toString(), {
    headers: {
      Authorization: `Bearer ${token}`,
      Version: API_VERSION,
      "Content-Type": "application/json",
    },
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GHL API ${path} failed (${res.status}): ${text}`);
  }
  return res.json();
}

// Sub-Accounts / Locations
export async function getSubAccounts(
  token: string,
  companyId: string
): Promise<SubAccount[]> {
  const data = await ghlFetch<{ locations: SubAccount[] }>(
    "/locations/search",
    token,
    { companyId, limit: "100" }
  );
  return data.locations || [];
}

export async function getSubAccount(
  token: string,
  locationId: string
): Promise<SubAccount> {
  const data = await ghlFetch<{ location: SubAccount }>(
    `/locations/${locationId}`,
    token
  );
  return data.location;
}

// Contacts
export async function getContacts(
  token: string,
  locationId: string,
  limit = 100
): Promise<{ contacts: Contact[]; total: number }> {
  return ghlFetch(`/contacts/`, token, {
    locationId,
    limit: limit.toString(),
  });
}

export async function getContactsCount(
  token: string,
  locationId: string
): Promise<number> {
  const data = await ghlFetch<{ total: number; contacts: Contact[] }>(
    `/contacts/`,
    token,
    { locationId, limit: "1" }
  );
  return data.total || 0;
}

export async function getRecentContacts(
  token: string,
  locationId: string,
  days: number
): Promise<Contact[]> {
  const since = new Date();
  since.setDate(since.getDate() - days);
  const data = await ghlFetch<{ contacts: Contact[] }>(`/contacts/`, token, {
    locationId,
    limit: "100",
    startAfter: since.toISOString(),
  });
  return data.contacts || [];
}

// Opportunities / Pipelines
export async function getPipelines(
  token: string,
  locationId: string
): Promise<Pipeline[]> {
  const data = await ghlFetch<{ pipelines: Pipeline[] }>(
    `/opportunities/pipelines`,
    token,
    { locationId }
  );
  return data.pipelines || [];
}

export async function getOpportunities(
  token: string,
  locationId: string,
  pipelineId?: string
): Promise<Opportunity[]> {
  const params: Record<string, string> = { locationId, limit: "100" };
  if (pipelineId) params.pipelineId = pipelineId;
  const data = await ghlFetch<{ opportunities: Opportunity[] }>(
    `/opportunities/search`,
    token,
    params
  );
  return data.opportunities || [];
}

// Conversations
export async function getConversations(
  token: string,
  locationId: string
): Promise<Conversation[]> {
  const data = await ghlFetch<{ conversations: Conversation[] }>(
    `/conversations/search`,
    token,
    { locationId, limit: "100" }
  );
  return data.conversations || [];
}

// Aggregate metrics for a single sub-account
export async function getSubAccountMetrics(
  token: string,
  locationId: string
): Promise<{
  totalContacts: number;
  newContactsLast30d: number;
  totalOpportunities: number;
  openOpportunities: number;
  wonOpportunities: number;
  lostOpportunities: number;
  pipelineValue: number;
  wonRevenue: number;
  conversationCount: number;
}> {
  // Parallel fetch for speed
  const [contactsData, opportunities, conversations] = await Promise.all([
    getContacts(token, locationId, 1).catch(() => ({
      contacts: [],
      total: 0,
    })),
    getOpportunities(token, locationId).catch(() => []),
    getConversations(token, locationId).catch(() => []),
  ]);

  const open = opportunities.filter((o) => o.status === "open");
  const won = opportunities.filter((o) => o.status === "won");
  const lost = opportunities.filter((o) => o.status === "lost");

  return {
    totalContacts: contactsData.total,
    newContactsLast30d: 0, // Would need date filtering
    totalOpportunities: opportunities.length,
    openOpportunities: open.length,
    wonOpportunities: won.length,
    lostOpportunities: lost.length,
    pipelineValue: open.reduce((sum, o) => sum + (o.monetaryValue || 0), 0),
    wonRevenue: won.reduce((sum, o) => sum + (o.monetaryValue || 0), 0),
    conversationCount: conversations.length,
  };
}
