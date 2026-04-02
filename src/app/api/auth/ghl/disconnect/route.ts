import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const response = NextResponse.redirect(new URL("/", req.nextUrl.origin));
  response.cookies.delete("ghl_access_token");
  response.cookies.delete("ghl_refresh_token");
  response.cookies.delete("ghl_company_id");
  return response;
}
