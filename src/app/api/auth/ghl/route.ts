import { NextRequest, NextResponse } from "next/server";
import { getAuthorizationUrl, exchangeCodeForTokens } from "@/lib/ghl-api";

// GET /api/auth/ghl — redirect to GHL OAuth
export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");

  // If no code, redirect to GHL OAuth
  if (!code) {
    return NextResponse.redirect(getAuthorizationUrl());
  }

  // Exchange code for tokens
  try {
    const tokens = await exchangeCodeForTokens(code);

    // In production: store tokens in DB, set session cookie
    // For MVP: store in cookie (encrypted in production)
    const response = NextResponse.redirect(
      new URL("/dashboard", req.nextUrl.origin)
    );
    response.cookies.set("ghl_access_token", tokens.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 86400, // 24h
    });
    response.cookies.set("ghl_refresh_token", tokens.refresh_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 365 * 86400, // 1 year
    });
    if (tokens.companyId) {
      response.cookies.set("ghl_company_id", tokens.companyId, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 365 * 86400,
      });
    }

    return response;
  } catch (error) {
    console.error("GHL OAuth error:", error);
    return NextResponse.redirect(
      new URL("/?error=oauth_failed", req.nextUrl.origin)
    );
  }
}
