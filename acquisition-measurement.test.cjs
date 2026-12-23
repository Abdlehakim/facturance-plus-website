const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");
const ts = require("typescript");

function harness(config = {}) {
  const cookies = new Map();
  const writes = [];
  const scripts = [];
  const target = {};
  const location = new URL("https://facturance.com/");
  const document = {
    referrer: "",
    get cookie() {
      return Array.from(cookies.entries(), ([key, value]) => key + "=" + value).join("; ");
    },
    set cookie(value) {
      writes.push(value);
      const [entry] = value.split(";");
      const index = entry.indexOf("=");
      const key = entry.slice(0, index);
      if (value.includes("Max-Age=0")) cookies.delete(key);
      else cookies.set(key, entry.slice(index + 1));
    },
    createElement: () => ({}),
    head: { append: script => scripts.push(script) },
  };
  // Timers only run through flushTimers (the settle delay after the tag loaded,
  // the hit windows); a hit window otherwise closes through the tag's event callback.
  const timers = [];
  const globals = {
    URL, URLSearchParams, location, document, window: target, process: { env: config },
    setTimeout: callback => timers.push(callback), clearTimeout: () => undefined,
  };
  const flushTimers = () => timers.splice(0).forEach(callback => callback());
  const consent = load("acquisition-consent");
  const tracker = load("public-measurement", { "./acquisition-consent": consent });

  function load(name, modules = {}) {
    const source = fs.readFileSync(path.join(__dirname, "src/lib", name + ".ts"), "utf8");
    const compiled = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    });
    const exports = {};
    vm.runInNewContext(compiled.outputText, { ...globals, exports, require: key => modules[key] });
    return exports;
  }

  return { consent, tracker, target, location, document, writes, scripts, load, flushTimers };
}

const all = { analytics: true, marketing: true };
const denied = { analytics: false, marketing: false };
const enabled = {
  NEXT_PUBLIC_META_TRACKING_ENABLED: "true",
  NEXT_PUBLIC_META_VIEW_CONTENT_ENABLED: "true",
  NEXT_PUBLIC_GA4_ENABLED: "true",
  NEXT_PUBLIC_GA4_SETTINGS_VERIFIED: "true",
  NEXT_PUBLIC_GA4_MEASUREMENT_ID: "G-TESTONLY",
};

test("provider flags and consent independently gate script loading", () => {
  const disabled = harness();
  disabled.consent.saveMeasurementConsent(all);
  disabled.tracker.updatePublicMeasurement(all, "/");
  assert.equal(disabled.scripts.length, 0);

  const active = harness(enabled);
  active.tracker.updatePublicMeasurement(denied, "/");
  assert.equal(active.scripts.length, 0);
  active.consent.saveMeasurementConsent({ analytics: true, marketing: false });
  active.tracker.updatePublicMeasurement(active.consent.readMeasurementConsent(), "/");
  assert.equal(active.scripts.length, 1);
  assert.match(active.scripts[0].src, /googletagmanager/);
});

test("the public PageView initializes once and rerenders do not send duplicates", () => {
  const { consent, tracker, target, location, scripts, flushTimers } = harness(enabled);
  consent.saveMeasurementConsent(all);
  tracker.updatePublicMeasurement(all, "/");
  tracker.updatePublicMeasurement(all, "/");
  assert.equal(scripts.length, 2);
  assert.equal(target["ga-disable-G-TESTONLY"], true, "the tag's own hits are blocked from the start");
  const pixelEvents = [];
  target.fbq.callMethod = (...args) => pixelEvents.push(args);
  assert.equal(target.fbq.queue.filter(args => args[0] === "init").length, 1);
  for (const script of scripts) script.onload();
  assert.equal(target.dataLayer.filter(args => args[1] === "page_view").length, 0,
    "the tag's start-up hits are processed while the flag is still set");
  flushTimers();
  tracker.updatePublicMeasurement(all, "/");
  assert.equal(pixelEvents.filter(args => args[2] === "PageView").length, 1);
  const pageViews = target.dataLayer.filter(args => args[1] === "page_view");
  assert.equal(pageViews.length, 1);
  assert.equal(target["ga-disable-G-TESTONLY"], false, "the flag is lifted while the explicit page_view is sent");
  pageViews[0][2].event_callback();
  assert.equal(target["ga-disable-G-TESTONLY"], true, "automatic hits are blocked again once the hit left");
  location.pathname = "/pricing";
  tracker.updatePublicMeasurement(all, "/pricing");
  assert.equal(pixelEvents.filter(args => args[2] === "ViewContent").length, 1);
  assert.equal(target.dataLayer.filter(args => args[1] === "page_view").length, 2);
  const viewItems = target.dataLayer.filter(args => args[1] === "view_item");
  assert.equal(viewItems.length, 1);
  assert.equal(target["ga-disable-G-TESTONLY"], false, "page_view and view_item share one window");
  viewItems[0][2].event_callback();
  assert.equal(target["ga-disable-G-TESTONLY"], true);
  assert.equal(scripts.length, 2);
});

test("campaigns move between Facturance hosts in a first-party cookie and are removed on withdrawal", () => {
  const { consent, writes, document } = harness();
  consent.rememberCampaign("?utm_source=meta");
  assert.equal(writes.length, 0);
  consent.saveMeasurementConsent(all);
  document.referrer = "https://www.google.tn/search?q=person%40example.test";
  consent.rememberCampaign("?utm_source=meta&utm_campaign=essai-tnd&utm_content=person%40example.test&fbclid=unused&utm_id=123456789012345");
  document.referrer = "https://client.plus.facturance.com/signup?email=person%40example.test";
  consent.rememberCampaign("?utm_source=search&utm_campaign=facturation&utm_term=123456789");
  const [campaign] = document.cookie.split("; ").filter(value => value.startsWith("facturance_campaign="));
  const { first, last } = JSON.parse(decodeURIComponent(campaign.split("=")[1]));
  const { captured_at: firstAt, ...firstLabels } = first;
  const { captured_at: lastAt, ...lastLabels } = last;
  assert.ok(Date.parse(firstAt) <= Date.parse(lastAt));
  assert.deepEqual(firstLabels, {
    utm_source: "meta", utm_campaign: "essai-tnd", utm_id: "123456789012345",
    referrer: "https://www.google.tn", landing_page: "/",
  });
  assert.deepEqual(lastLabels, { utm_source: "search", utm_campaign: "facturation", landing_page: "/" });
  const beforeDirect = document.cookie;
  consent.rememberCampaign("");
  assert.equal(document.cookie, beforeDirect);
  assert.match(writes[2], /Path=\/; SameSite=Lax; Domain=facturance\.com; Secure/);
  consent.saveMeasurementConsent(denied);
  assert.doesNotMatch(document.cookie, /facturance_campaign/);
});

test("the compatibility redirect hands off the campaign by consented cookie only", () => {
  const { consent, load } = harness();
  const { NextRequest } = require("next/server");
  const { GET } = load("../app/(auth)/register/route", {
    "next/server": require("next/server"),
    "@/lib/acquisition-consent": consent,
    "@/lib/plans": load("plans"),
    "@/lib/urls": { CLIENT_SIGNUP_URL: "https://client.plus.facturance.com/signup" },
  });
  const inbound = "https://facturance.com/register?plan=starter&utm_source=meta&utm_medium=cpc&utm_term=no%40example.test";
  const deniedResponse = GET(new NextRequest(inbound));
  assert.equal(deniedResponse.headers.get("set-cookie"), null);
  const grantedResponse = GET(new NextRequest(inbound, {
    headers: { cookie: "facturance_measurement=v2.01" },
  }));
  assert.equal(grantedResponse.headers.get("location"), "https://client.plus.facturance.com/signup?plan=starter");
  assert.equal(grantedResponse.headers.get("cache-control"), "private, no-store");
  const cookie = grantedResponse.headers.get("set-cookie");
  assert.match(cookie, /Domain=facturance\.com/i);
  assert.match(cookie, /Secure/);
  assert.doesNotMatch(cookie, /example\.test|utm_term/);
});

test("click capture and the Google identity handoff each require their own permission", () => {
  const { consent, document } = harness({ NEXT_PUBLIC_ACQUISITION_CLICK_IDS: "gclid" });
  const labels = "?gclid=GoogleCampaign_123456&fbclid=MetaCampaign_123456";
  consent.rememberCampaign(labels);
  consent.rememberGa4Client("G-TESTONLY", "123456.7890");
  assert.equal(document.cookie, "");
  consent.saveMeasurementConsent({ analytics: false, marketing: true });
  consent.rememberCampaign(labels);
  consent.rememberGa4Client("G-TESTONLY", "123456.7890");
  assert.match(document.cookie, /gclid/);
  assert.doesNotMatch(document.cookie, /fbclid|facturance_ga_client/);
  consent.saveMeasurementConsent(all);
  consent.rememberGa4Client("G-TESTONLY", "123456.7890", 1700000000);
  assert.match(document.cookie, /facturance_ga_client=G-TESTONLY:123456\.7890:1700000000/);
  consent.saveMeasurementConsent(denied);
  assert.doesNotMatch(document.cookie, /facturance_ga_client|facturance_campaign/);
});

test("GA4 waits for property review and only accepts consented campaign parameters", () => {
  const off = harness({ ...enabled, NEXT_PUBLIC_GA4_SETTINGS_VERIFIED: "false" });
  off.consent.saveMeasurementConsent({ analytics: true, marketing: false });
  off.tracker.updatePublicMeasurement({ analytics: true, marketing: false }, "/");
  assert.equal(off.scripts.length, 0);

  const { consent, tracker, target, location, scripts, flushTimers } = harness(enabled);
  consent.saveMeasurementConsent(all);
  location.search = "?utm_source=campaign&utm_id=123456789012345";
  tracker.updatePublicMeasurement(all, "/");
  assert.equal(scripts.length, 1);
  assert.match(scripts[0].src, /googletagmanager/);
  scripts[0].onload();
  flushTimers();
  const page = target.dataLayer.find(args => args[1] === "page_view");
  assert.equal(page[2].page_location, "https://facturance.com/?utm_source=campaign&utm_id=123456789012345");
  location.search = "?utm_source=campaign&fbclid=approved-looking-value";
  tracker.updatePublicMeasurement(all, "/");
  assert.equal(target.dataLayer.filter(args => args[1] === "page_view").length, 1);
});

test("no tags are initialized on disallowed routes or URLs carrying parameters", () => {
  const { consent, tracker, location, scripts } = harness(enabled);
  consent.saveMeasurementConsent(all);
  location.search = "?email=person%40example.test";
  tracker.updatePublicMeasurement(all, "/");
  location.search = "";
  location.pathname = "/generateur-facture-tunisie";
  tracker.updatePublicMeasurement(all, location.pathname);
  assert.equal(scripts.length, 0);
});

test("withdrawing analytics consent removes the Google tag cookies", () => {
  const { consent, document, writes } = harness(enabled);
  consent.saveMeasurementConsent(all);
  document.cookie = "_ga=GA1.1.1234.5678; Path=/";
  document.cookie = "_ga_TESTONLY=GS2.1.s1234; Path=/";
  document.cookie = "_gid_unrelated=keep; Path=/";
  consent.saveMeasurementConsent({ analytics: false, marketing: true });
  assert.doesNotMatch(document.cookie, /_ga=|_ga_TESTONLY/);
  assert.match(document.cookie, /_gid_unrelated=keep/);
  assert.match(document.cookie, /facturance_measurement=v2\.01/);
  assert.ok(writes.some(value => /^_ga_TESTONLY=; Max-Age=0; Path=\/; SameSite=Lax; Domain=facturance\.com/.test(value)));
  assert.ok(writes.some(value => value === "_ga=; Max-Age=0; Path=/"));
});

test("withdrawal before blocked or delayed script load still suppresses page events", () => {
  const { consent, tracker, target, scripts, flushTimers } = harness(enabled);
  consent.saveMeasurementConsent(all);
  tracker.updatePublicMeasurement(all, "/");
  consent.saveMeasurementConsent(denied);
  tracker.updatePublicMeasurement(denied, "/");
  const pixelEvents = [];
  target.fbq.callMethod = (...args) => pixelEvents.push(args);
  for (const script of scripts) script.onload();
  flushTimers();
  assert.equal(pixelEvents.filter(args => args[2] === "PageView").length, 0);
  assert.equal(target.dataLayer.filter(args => args[1] === "page_view").length, 0);
});
