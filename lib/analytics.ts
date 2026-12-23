import { readLocal, writeLocal } from "./storage";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean;
  }
}

export type Consent = "accepted" | "rejected";
const consentKey = "organizirun-analytics";
const consentEvent = "organizirun-consent-change";
const measurementId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim();
export const analyticsConfigured = Boolean(measurementId);
let tabConsent: Consent | null = null;

export function readConsent(): Consent | null {
  const value = tabConsent ?? readLocal(consentKey);
  return value === "accepted" || value === "rejected" ? value : null;
}

export function subscribeToConsent(notify: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === consentKey || event.key === null) {
      tabConsent = null;
      notify();
    }
  }
  window.addEventListener("storage", onStorage);
  window.addEventListener(consentEvent, notify);
  window.addEventListener("pageshow", notify);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(consentEvent, notify);
    window.removeEventListener("pageshow", notify);
  };
}

export function chooseConsent(value: Consent) {
  tabConsent = writeLocal(consentKey, value) ? null : value;
  window.dispatchEvent(new Event(consentEvent));
}

export function track(event: string) {
  if (readConsent() === "accepted") {
    window.gtag?.("event", event, { page_location: `${location.origin}/`, page_referrer: "" });
  }
}

export function applyConsent(consent: Consent | null) {
  if (!measurementId) return;
  const allowed = consent === "accepted";
  window[`ga-disable-${measurementId}`] = !allowed;
  if (!allowed) {
    window.gtag?.("consent", "update", { analytics_storage: "denied" });
    try {
      for (const name of ["_ga", `_ga_${measurementId.replace(/^G-/, "")}`]) {
        document.cookie = `${name}=; Max-Age=0; Path=/`;
      }
    } catch {
      // Cookie access can be blocked even when localStorage is available.
    }
    return;
  }

  if (window.gtag) {
    window.gtag("consent", "update", { analytics_storage: "granted" });
    return;
  }
  window.dataLayer ??= [];
  window.gtag = function () {
    // The Google tag consumes the arguments object for each queued command.
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer?.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", measurementId, {
    cookie_domain: "none",
    send_page_view: false,
    page_location: `${location.origin}/`,
    page_referrer: "",
  });
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  script.async = true;
  script.dataset.organizirunGa = "true";
  document.head.append(script);
}
