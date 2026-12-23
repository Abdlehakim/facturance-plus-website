export type MeasurementConsent = { analytics: boolean; marketing: boolean };

export const CONSENT_COOKIE = "facturance_measurement";
export const CAMPAIGN_COOKIE = "facturance_campaign";
const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
type Campaign = Partial<Record<(typeof CAMPAIGN_KEYS)[number], string>>;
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
  if (!cookie || !/^v1\.[01]{2}$/.test(cookie)) return null;
  return { analytics: cookie[3] === "1", marketing: cookie[4] === "1" };
}

export function readMeasurementConsent(): MeasurementConsent | null {
  return parseMeasurementConsent(readCookieHeader(document.cookie, CONSENT_COOKIE));
}

export function saveMeasurementConsent(consent: MeasurementConsent) {
  writeCookie(CONSENT_COOKIE, "v1." + Number(consent.analytics) + Number(consent.marketing), 180 * 24 * 60 * 60);
  if (!consent.marketing) writeCookie(CAMPAIGN_COOKIE, "", 0);
}

export function readCampaign(query: string): Campaign {
  const params = new URLSearchParams(query);
  return Object.fromEntries(CAMPAIGN_KEYS.flatMap(key => {
    const values = params.getAll(key);
    const value = values[0];
    // Restrict storage to short campaign slugs. Reject emails, URLs, JWTs,
    // UUIDs, opaque long hex strings, and standalone phone/number values.
    if (values.length !== 1 || !value || !/^[a-z][a-z0-9_-]{0,47}$/i.test(value) ||
        /^[a-f0-9-]{24,}$/i.test(value)) return [];
    return [[key, value]];
  }));
}

function normalizeStoredCampaign(value: unknown): Campaign {
  if (!value || typeof value !== "object") return {};
  const params = new URLSearchParams();
  for (const key of CAMPAIGN_KEYS) {
    const label: unknown = (value as Record<string, unknown>)[key];
    if (typeof label === "string") params.set(key, label);
  }
  return readCampaign(params.toString());
}

export function updateCampaign(query: string, stored?: string): string | undefined {
  const campaign = readCampaign(query);
  if (Object.keys(campaign).length === 0) return;

  let first: Campaign = campaign;
  if (stored && stored.length <= 2048) {
    try {
      const previous = normalizeStoredCampaign(JSON.parse(decodeURIComponent(stored)).first);
      if (Object.keys(previous).length > 0) first = previous;
    } catch {
      // A malformed first-party value does not affect the current visit.
    }
  }
  return JSON.stringify({ first, last: campaign });
}

export function rememberCampaign(query: string) {
  if (!readMeasurementConsent()?.marketing) return;
  const campaign = updateCampaign(query, readCookieHeader(document.cookie, CAMPAIGN_COOKIE));
  if (campaign) writeCookie(CAMPAIGN_COOKIE, encodeURIComponent(campaign), CAMPAIGN_AGE);
}
