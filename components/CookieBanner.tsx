"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import {
  analyticsConfigured,
  applyConsent,
  chooseConsent,
  readConsent,
  subscribeToConsent,
  type Consent,
} from "../lib/analytics";

function useConsent() {
  return useSyncExternalStore(subscribeToConsent, readConsent, () => undefined);
}

function ConsentButtons({ consent }: { consent: Consent | null | undefined }) {
  return (
    <div className="cookie-actions">
      <button
        type="button"
        aria-pressed={consent === "rejected"}
        onClick={() => chooseConsent("rejected")}
      >
        Odbij analitiku
      </button>
      <button
        type="button"
        aria-pressed={consent === "accepted"}
        onClick={() => chooseConsent("accepted")}
      >
        Prihvati analitiku
      </button>
    </div>
  );
}

export function CookieSettings() {
  const consent = useConsent();
  return (
    <section className="cookie-settings" id="postavke" aria-labelledby="cookie-title">
      <h2 id="cookie-title">Postavke kolačića</h2>
      <p role="status">
        {consent === undefined
          ? "Učitavam postavke…"
          : consent === "accepted"
            ? "Analitički kolačići su prihvaćeni."
            : consent === "rejected"
              ? "Analitički kolačići su odbijeni."
              : "Još nema odabira. Analitika je isključena."}
      </p>
      <ConsentButtons consent={consent} />
      <p>
        Izbor možeš promijeniti kad god želiš. Za povlačenje privole odaberi „Odbij analitiku”.
        {!analyticsConfigured &&
          " Google Analytics trenutačno nije aktivan. Spremamo samo tvoj izbor."}
      </p>
    </section>
  );
}

export function CookieBanner() {
  const consent = useConsent();
  const pathname = usePathname();
  useEffect(() => {
    if (consent !== undefined) applyConsent(consent);
  }, [consent]);

  if (consent !== null || pathname === "/cookies") return null;
  return (
    <aside className="cookie-banner" aria-label="Analitički kolačići">
      <p>
        Smijemo li koristiti Google Analytics za statistiku korištenja?{" "}
        <Link href="/cookies">O kolačićima i postavkama</Link>
      </p>
      <ConsentButtons consent={consent} />
    </aside>
  );
}
