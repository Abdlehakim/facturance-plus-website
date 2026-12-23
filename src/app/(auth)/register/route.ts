import { NextResponse, type NextRequest } from "next/server";
import { parseSelectablePlan } from "@/lib/plans";
import {
  CAMPAIGN_AGE,
  CAMPAIGN_COOKIE,
  CONSENT_COOKIE,
  marketingCookieDomain,
  parseMeasurementConsent,
  readCookieHeader,
  updateCampaign,
} from "@/lib/acquisition-consent";
import { CLIENT_SIGNUP_URL } from "@/lib/urls";

export function GET(request: NextRequest) {
  const plan = parseSelectablePlan(request.nextUrl.searchParams.get("plan"));
  const destination = plan ? CLIENT_SIGNUP_URL + "?plan=" + encodeURIComponent(plan) : CLIENT_SIGNUP_URL;
  const response = NextResponse.redirect(destination);
  response.headers.set("Cache-Control", "private, no-store");
  response.headers.set("Referrer-Policy", "no-referrer");
  const cookies = request.headers.get("cookie") ?? "";

  if (parseMeasurementConsent(readCookieHeader(cookies, CONSENT_COOKIE))?.marketing) {
    const campaign = updateCampaign(
      request.nextUrl.search,
      readCookieHeader(cookies, CAMPAIGN_COOKIE),
      "/register",
      request.headers.get("referer") ?? undefined,
    );
    if (campaign) response.cookies.set(CAMPAIGN_COOKIE, campaign, {
      domain: marketingCookieDomain(request.nextUrl),
      httpOnly: false,
      maxAge: CAMPAIGN_AGE,
      path: "/",
      sameSite: "lax",
      secure: request.nextUrl.protocol === "https:",
    });
  }

  return response;
}
