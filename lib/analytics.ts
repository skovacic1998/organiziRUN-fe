declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}
import { readLocal } from "./storage";
export function analyticsAllowed() {
  return readLocal("organizirun-analytics") === "accepted";
}
export function track(event: string) {
  if (analyticsAllowed()) window.gtag?.("event", event, { page_location: `${location.origin}/` });
}
export function loadAnalytics() {
  const id = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  if (!id || !analyticsAllowed() || document.querySelector("script[data-organizirun-ga]")) return;
  const script = document.createElement("script");
  script.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  script.async = true;
  script.dataset.organizirunGa = "true";
  document.head.append(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = (...args) => window.dataLayer?.push(args);
  window.gtag("js", new Date());
  window.gtag("config", id, {
    send_page_view: false,
    page_location: `${location.origin}/`,
    page_referrer: "",
  });
}
