"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { captureAttribution, trackEvent } from "@/lib/analytics";

const isAdminPath = (path: string) => /\/admin(\/|$)/.test(path);

/**
 * Keeps Google Analytics clean and records the contact intents the site cares about:
 * - never measures /admin pages or browsers flagged as internal (visit any page with ?internal=1 once; ?internal=0 undoes it)
 * - sends an event for clicks on phone, email, Zalo, WhatsApp and "contact" buttons
 * - stores first-touch attribution so a lead can be traced back to where it came from
 */
export default function AnalyticsTracker({ measurementId }: { measurementId: string }) {
  const pathname = usePathname();

  useEffect(() => {
    const w = window as unknown as Record<string, unknown>;
    let internal = false;
    try {
      const q = new URLSearchParams(location.search).get("internal");
      if (q === "1") localStorage.setItem("anbu_internal", "1");
      if (q === "0") localStorage.removeItem("anbu_internal");
      internal = localStorage.getItem("anbu_internal") === "1";
    } catch {}
    const off = internal || isAdminPath(pathname);
    w[`ga-disable-${measurementId}`] = off;
    if (!off) captureAttribution();
  }, [pathname, measurementId]);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href") || "";
      if (!a || !href) return;
      const common = { link_url: href.slice(0, 120), page_path: location.pathname, link_text: (a.textContent || "").trim().slice(0, 60) };
      if (href.startsWith("tel:")) trackEvent("click_phone", common);
      else if (href.startsWith("mailto:")) trackEvent("click_email", common);
      else if (/^https?:\/\/(www\.)?zalo\.me\//.test(href)) trackEvent("click_zalo", common);
      else if (/^https?:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href)) trackEvent("click_whatsapp", common);
      else if (/^\/(vi|en)\/contact\/?(\?|#|$)/.test(href)) trackEvent("click_contact_cta", common);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
