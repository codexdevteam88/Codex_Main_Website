/**
 * GA4/GTM event helpers for lead tracking.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: Record<string, unknown>[];
  }
}

export function trackLeadEvent(
  eventName: "generate_lead" | "contact_submit" | "whatsapp_click",
  params?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") return;

  const payload = {
    event: eventName,
    ...params,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params ?? {});
    return;
  }

  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push(payload);
}
