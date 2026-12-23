export type MeasurementConsent = { analytics: boolean; marketing: boolean };

export const CONSENT_COOKIE = "facturance_measurement";
export const CAMPAIGN_COOKIE = "facturance_campaign";
const GA_CLIENT_COOKIE = "facturance_ga_client";
const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id"] as const;
const CLICK_KEYS = ["fbclid", "gclid"] as const;
const approvedClicks = (process.env.NEXT_PUBLIC_ACQUISITION_CLICK_IDS ?? "").split(",");
const allowedCampaignKeys = [...CAMPAIGN_KEYS, ...CLICK_KEYS.filter(key => approvedClicks.includes(key))];
type CampaignKey = (typeof allowedCampaignKeys)[number];
type Campaign = Partial<Record<CampaignKey, string>>;
type Touch = Campaign & { landing_page?: string; referrer?: string; captured_at?: string };
const LANDING_PAGES = new Set([
  "/", "/pricing", "/register", "/logiciel-facturation-tunisie",
  "/logiciel-facturation-hors-ligne-tunisie",
  "/logiciel-gestion-commerciale-tunisie", "/logiciel-gestion-stock-tunisie",
]);
const REFERRER_ORIGINS = new Set([
  "https://www.google.com", "https://www.google.tn", "https://www.bing.com",
  "https://www.facebook.com", "https://m.facebook.com", "https://l.facebook.com",
  "https://www.instagram.com", "https://l.instagram.com", "https://www.linkedin.com",
]);
export const CAMPAIGN_AGE = 30 * 24 * 60 * 60;

export function readCookieHeader(header: string, name: string): string | undefined {
  const matches = header.split(";").map(value => value.trim())
    .filter(value => value.startsWith(name + "="));
  return matches.length === 1 ? matches[0].slice(name.length + 1) : undefined;
}

export function marketingCookieDomain(url: { protocol: string; hostname: string }): string | undefined {
  return url.protocol === "https:" &&
    ["facturance.com", "www.facturance.com", "client.plus.facturance.com"].includes(url.hostname)
    ? "facturance.com"
    : undefined;
}

function writeCookie(name: string, value: string, age: number) {
  const scopedDomain = marketingCookieDomain(location);
  const domain = scopedDomain ? "; Domain=" + scopedDomain : "";
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = name + "=" + value + "; Max-Age=" + age + "; Path=/; SameSite=Lax" + domain + secure;
}

export function parseMeasurementConsent(cookie?: string): MeasurementConsent | null {
  if (!cookie || !/^v2\.[01]{2}$/.test(cookie)) return null;
  return { analytics: cookie[3] === "1", marketing: cookie[4] === "1" };
}

export function readMeasurementConsent(): MeasurementConsent | null {
  return parseMeasurementConsent(readCookieHeader(document.cookie, CONSENT_COOKIE));
}

export function saveMeasurementConsent(consent: MeasurementConsent) {
  writeCookie(CONSENT_COOKIE, "v2." + Number(consent.analytics) + Number(consent.marketing), 180 * 24 * 60 * 60);
  if (!consent.marketing) {
    writeCookie(CAMPAIGN_COOKIE, "", 0);
    capturedLocation = undefined;
  }
  if (!consent.analytics) {
    writeCookie(GA_CLIENT_COOKIE, "", 0);
    removeGoogleCookies();
  }
}

/**
 * Withdrawal removes the identifiers the Google tag stored (`_ga` and the
 * per-stream `_ga_<id>` cookie). The tag writes them for the whole site
 * domain, so both the shared domain and the host-only forms are expired.
 */
function removeGoogleCookies() {
  for (const entry of document.cookie.split(";")) {
    const name = entry.trim().split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    writeCookie(name, "", 0);
    document.cookie = name + "=; Max-Age=0; Path=/";
  }
}

export function rememberGa4Client(measurementId: string, clientId: unknown, sessionId?: unknown) {
  if (!/^G-[A-Z0-9]{1,20}$/.test(measurementId) ||
    typeof clientId !== "string" || !/^\d{1,20}\.\d{1,20}$/.test(clientId)) return;
  try {
    if (readMeasurementConsent()?.analytics) {
      const session = typeof sessionId === "string" || typeof sessionId === "number" ? String(sessionId) : "";
      const suffix = /^[1-9]\d{0,12}$/.test(session) ? ":" + session : "";
      const value = measurementId + ":" + clientId;
      if (!suffix && readCookieHeader(document.cookie, GA_CLIENT_COOKIE)?.startsWith(value + ":")) return;
      writeCookie(GA_CLIENT_COOKIE, value + suffix, 30 * 60);
    }
  } catch {
    // A blocked cookie must not affect the Google callback or site navigation.
  }
}

export function readCampaign(query: string): Campaign {
  const params = new URLSearchParams(query);
  return Object.fromEntries(allowedCampaignKeys.flatMap<[CampaignKey, string]>(key => {
    const values = params.getAll(key);
    const value = values[0];
    if (values.length !== 1 || !value) return [];
    if (key === "fbclid" || key === "gclid") {
      return /^[A-Za-z0-9_-]{12,160}$/.test(value) ? [[key, value]] : [];
    }
    if (key === "utm_id" && /^\d{12,20}$/.test(value)) return [[key, value]];
    // Reject emails, URLs, JWTs, UUIDs, and phone/number values in other UTM labels.
    return /^[a-z][a-z0-9_-]{0,47}$/i.test(value) && !/^[a-f0-9-]{24,}$/i.test(value)
      ? [[key, value]] : [];
  }));
}

function normalizeStoredTouch(value: unknown, now: Date): Touch | undefined {
  if (!value || typeof value !== "object") return undefined;
  const input = value as Record<string, unknown>;
  const params = new URLSearchParams();
  for (const key of allowedCampaignKeys) {
    const label = input[key];
    if (typeof label === "string") params.set(key, label);
  }
  const touch: Touch = readCampaign(params.toString());
  if (typeof input.referrer === "string" && REFERRER_ORIGINS.has(input.referrer)) touch.referrer = input.referrer;
  if (Object.keys(touch).length === 0) return undefined;
  if (typeof input.landing_page === "string" && LANDING_PAGES.has(input.landing_page)) {
    touch.landing_page = input.landing_page;
  }
  if (typeof input.captured_at === "string" && input.captured_at.length === 24) {
    const age = now.getTime() - Date.parse(input.captured_at);
    if (age >= -300_000 && age <= CAMPAIGN_AGE * 1000) touch.captured_at = input.captured_at;
    else return undefined;
  }
  return touch;
}

export function updateCampaign(query: string, stored?: string, landingPage?: string, referrer?: string): string | undefined {
  const campaign = readCampaign(query);
  const now = new Date();
  let first: Touch | undefined;
  if (stored && stored.length <= 2048) {
    try {
      first = normalizeStoredTouch(JSON.parse(decodeURIComponent(stored)).first, now);
    } catch {
      // A malformed first-party value does not affect the current visit.
    }
  }

  let origin: string | undefined;
  if (referrer) {
    try {
      const candidate = new URL(referrer).origin;
      if (REFERRER_ORIGINS.has(candidate)) origin = candidate;
    } catch {
      // Invalid referrers are ignored.
    }
  }
  // Direct and internal visits do not replace a known campaign.
  if (Object.keys(campaign).length === 0 && (first || !origin)) return undefined;
  const last: Touch = { ...campaign, captured_at: now.toISOString() };
  if (landingPage && LANDING_PAGES.has(landingPage)) last.landing_page = landingPage;
  if (origin) last.referrer = origin;
  return JSON.stringify({ first: first ?? last, last });
}

let capturedLocation: string | undefined;

export function rememberCampaign(query: string) {
  const current = location.pathname + query;
  if (current === capturedLocation || !readMeasurementConsent()?.marketing) return;
  capturedLocation = current;
  const campaign = updateCampaign(query, readCookieHeader(document.cookie, CAMPAIGN_COOKIE), location.pathname, document.referrer);
  if (campaign) writeCookie(CAMPAIGN_COOKIE, encodeURIComponent(campaign), CAMPAIGN_AGE);
}
