import { readCampaign, readMeasurementConsent, rememberGa4Client, type MeasurementConsent } from "./acquisition-consent";

const PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "4420043298249905";
const META_ENABLED = PIXEL_ID === "4420043298249905" && process.env.NEXT_PUBLIC_META_TRACKING_ENABLED === "true";
const META_PRODUCT_VIEWS = process.env.NEXT_PUBLIC_META_VIEW_CONTENT_ENABLED === "true";
const GA_ID = process.env.NEXT_PUBLIC_GA4_MEASUREMENT_ID ?? "";
const GA_ENABLED = process.env.NEXT_PUBLIC_GA4_ENABLED === "true" &&
  process.env.NEXT_PUBLIC_GA4_SETTINGS_VERIFIED === "true" && /^G-[A-Z0-9]+$/.test(GA_ID);

export const hasPublicMeasurement = META_ENABLED || GA_ENABLED;

const productPaths = new Set([
  "/pricing",
  "/logiciel-facturation-tunisie",
  "/logiciel-facturation-hors-ligne-tunisie",
  "/logiciel-gestion-commerciale-tunisie",
  "/logiciel-gestion-stock-tunisie",
]);

type Pixel = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue: unknown[][];
  loaded: boolean;
  version: string;
  push?: Pixel;
};

type MeasurementWindow = Window & {
  fbq?: Pixel;
  _fbq?: Pixel;
  dataLayer?: IArguments[];
  gtag?: (...args: unknown[]) => void;
};

// The tag honours the `ga-disable-<ID>` opt-out flag when it processes an
// event, not when the hit leaves (queued hits are released up to several
// seconds later). It processes its own start-up hits (a page view, a scroll
// already at 90 %) shortly after it has loaded, so the explicit events start
// once that moment has passed with the flag still set. The event callback
// fires when the event was processed; the timer covers a tag that never answers.
const TAG_SETTLE = 1000;
const HIT_WINDOW = 2000;

let pixel: Pixel | undefined;
let metaReady = false;
let googleReady = false;
let metaPath: string | undefined;
let googlePath: string | undefined;
let googleHitWindows = 0;

/**
 * Hits the tag would send on its own (Enhanced measurement page views, history
 * changes, scrolls) are dropped: the opt-out flag is lifted only while one of
 * our explicit events is being sent, so every eligible page is counted once.
 */
function openGoogleHitWindow(target: MeasurementWindow) {
  googleHitWindows += 1;
  Reflect.set(target, "ga-disable-" + GA_ID, false);
  let open = true;
  const close = () => {
    if (!open) return;
    open = false;
    clearTimeout(timer);
    googleHitWindows -= 1;
    if (googleHitWindows === 0) Reflect.set(target, "ga-disable-" + GA_ID, true);
  };
  const timer = setTimeout(close, HIT_WINDOW);
  return { event_callback: close, event_timeout: HIT_WINDOW };
}

function loadScript(src: string, ready: () => void) {
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  script.referrerPolicy = "no-referrer";
  script.onload = ready;
  document.head.append(script);
}

function initMeta(target: MeasurementWindow, onLoad: () => void) {
  if (target.fbq) return;
  const bootstrap: Pixel = Object.assign(
    (...args: unknown[]) => {
      if (bootstrap.callMethod) bootstrap.callMethod(...args);
      else bootstrap.queue.push(args);
    },
    { queue: [] as unknown[][], loaded: true, version: "2.0" },
  );
  bootstrap.push = bootstrap;
  pixel = target.fbq = target._fbq = bootstrap;
  bootstrap("set", "autoConfig", false, PIXEL_ID);
  bootstrap("init", PIXEL_ID);
  loadScript("https://connect.facebook.net/en_US/fbevents.js", onLoad);
}

function initGoogle(target: MeasurementWindow, onLoad: () => void) {
  if (target.gtag || target.dataLayer) return;
  Reflect.set(target, "ga-disable-" + GA_ID, true);
  target.dataLayer = [];
  target.gtag = function () {
    // eslint-disable-next-line prefer-rest-params -- gtag queues arguments objects.
    target.dataLayer?.push(arguments);
  };
  target.gtag("consent", "default", {
    analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
  });
  target.gtag("js", new Date());
  target.gtag("config", GA_ID, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ignore_referrer: true,
  });
  loadScript("https://www.googletagmanager.com/gtag/js?id=" + GA_ID, () => setTimeout(onLoad, TAG_SETTLE));
}

function googlePageLocation(path: string, marketingConsent: boolean) {
  const page = new URL(path, location.origin);
  if (!location.search) return page.href;
  if (!marketingConsent) return undefined;

  const campaign = readCampaign(location.search);
  for (const [key, value] of new URLSearchParams(location.search)) {
    // Only validated UTM values may be present when loading the vendor tag.
    // First-party click IDs never travel in our GA4 URL or event parameters.
    if (!key.startsWith("utm_") || campaign[key as keyof typeof campaign] !== value) return undefined;
    page.searchParams.set(key, value);
  }
  return page.href;
}

export function updatePublicMeasurement(consent: MeasurementConsent, path: string) {
  const target = window as MeasurementWindow;
  const eligible = path === "/" || productPaths.has(path);
  const samePath = eligible && location.pathname === path && !location.hash;
  const safePage = samePath && !location.search;
  const gaLocation = samePath && consent.analytics ? googlePageLocation(path, consent.marketing) : undefined;
  const safeReferrer = !document.referrer || !/[?#]/.test(document.referrer);
  const metaAllowed = META_ENABLED && consent.marketing && safePage && safeReferrer;
  const googleAllowed = GA_ENABLED && Boolean(gaLocation) && safeReferrer;
  const stillEligible = () => location.pathname === path && !location.search && !location.hash;

  try {
    if (!metaAllowed) {
      if (metaReady) pixel?.("consent", "revoke");
      metaPath = undefined;
    } else {
      const track = () => {
        if (!stillEligible() || metaPath === path || !pixel) return;
        pixel("consent", "grant");
        pixel("trackSingle", PIXEL_ID, "PageView");
        if (META_PRODUCT_VIEWS && productPaths.has(path)) pixel("trackSingle", PIXEL_ID, "ViewContent");
        metaPath = path;
      };
      if (metaReady) track();
      else initMeta(target, () => {
        metaReady = true;
        sendLatest?.();
      });
    }

    if (GA_ENABLED && googleHitWindows === 0) Reflect.set(target, "ga-disable-" + GA_ID, true);
    if (!googleAllowed) googlePath = undefined;
    else {
      const track = () => {
        if (!gaLocation || location.pathname !== path || location.hash ||
          googlePageLocation(path, consent.marketing) !== gaLocation || googlePath === gaLocation) return;
        const fields = { page_location: gaLocation, page_referrer: "", send_to: GA_ID };
        const productPage = productPaths.has(path);
        const settle = openGoogleHitWindow(target);
        target.gtag?.("event", "page_view", productPage ? fields : { ...fields, ...settle });
        target.gtag?.("get", GA_ID, "client_id", (clientId: unknown) => {
          rememberGa4Client(GA_ID, clientId);
          target.gtag?.("get", GA_ID, "session_id", (sessionId: unknown) => {
            rememberGa4Client(GA_ID, clientId, sessionId);
          });
        });
        if (productPage) target.gtag?.("event", "view_item", {
          ...fields, items: [{ item_id: "facturance-plus", item_name: "Facturance Plus" }], ...settle,
        });
        googlePath = gaLocation;
      };
      if (googleReady) track();
      else initGoogle(target, () => {
        googleReady = true;
        sendLatest?.();
      });
    }
  } catch {
    // Advertising and analytics do not participate in site navigation.
  }

  sendLatest = () => updatePublicMeasurement(readMeasurementConsent() ?? { analytics: false, marketing: false }, path);
}

let sendLatest: (() => void) | undefined;
