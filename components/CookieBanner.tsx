"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { loadAnalytics } from "../lib/analytics";
import { readLocal, writeLocal } from "../lib/storage";

const subscribeToConsent = () => () => {};
const serverConsent = () => null;
const browserConsent = () => readLocal("organizirun-analytics");

export function CookieBanner() {
  const consent = useSyncExternalStore(subscribeToConsent, browserConsent, serverConsent);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    if (consent === "accepted") loadAnalytics();
  }, [consent]);
  function choose(value: "accepted" | "rejected") {
    writeLocal("organizirun-analytics", value);
    if (value === "accepted") loadAnalytics();
    setDismissed(true);
  }
  if (consent !== null || dismissed) return null;
  return (
    <aside className="cookie-banner" aria-label="Postavke kolačića">
      <p>Želiš li nam pomoći anonimnom analitikom?</p>
      <div className="cookie-actions">
        <button className="cookie-reject" onClick={() => choose("rejected")}>
          Ne hvala
        </button>
        <button className="button small" onClick={() => choose("accepted")}>
          Prihvati analitiku
        </button>
      </div>
    </aside>
  );
}
