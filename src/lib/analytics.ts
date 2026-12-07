/**
 * Small helpers around Google Analytics 4 (gtag) and first-touch attribution.
 * Everything here is safe to call on the server or when analytics is blocked: it just does nothing.
 */

type Gtag = (...args: unknown[]) => void;

export type Attribution = {
  landingPage: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
};

const STORAGE_KEY = "anbu_attr";

export function trackEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag === "function") gtag("event", name, params);
}

/** Remember how this visitor first arrived (landing page, referrer host, UTM tags). Only the first visit is stored. */
export function captureAttribution() {
  try {
    if (localStorage.getItem(STORAGE_KEY)) return;
    const q = new URLSearchParams(location.search);
    let referrer = "";
    try {
      const host = document.referrer ? new URL(document.referrer).hostname : "";
      if (host && host !== location.hostname) referrer = host;
    } catch {}
    const attr: Attribution = {
      landingPage: location.pathname,
      referrer,
      utmSource: q.get("utm_source") || "",
      utmMedium: q.get("utm_medium") || "",
      utmCampaign: q.get("utm_campaign") || "",
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(attr));
  } catch {}
}

export function getAttribution(): Attribution | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Attribution) : null;
  } catch {
    return null;
  }
}
