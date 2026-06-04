"use client";

/**
 * Cookie consent state and analytics script loading (GA4 / GTM).
 * Scripts load only after the user accepts cookies.
 */

import type { SiteIntegrations } from "@/lib/types";
import Script from "next/script";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export const COOKIE_CONSENT_KEY = "codex-cookie-consent";

export type CookieConsentStatus = "pending" | "accepted" | "rejected";

interface AnalyticsContextValue {
  consent: CookieConsentStatus;
  acceptCookies: () => void;
  rejectCookies: () => void;
  hasAnalytics: boolean;
}

const AnalyticsContext = createContext<AnalyticsContextValue | null>(null);

interface AnalyticsProviderProps {
  children: ReactNode;
  integrations?: SiteIntegrations | null;
}

/**
 * Provides cookie consent state and conditionally injects GA4/GTM scripts.
 */
export function AnalyticsProvider({
  children,
  integrations,
}: AnalyticsProviderProps) {
  const [consent, setConsent] = useState<CookieConsentStatus>("pending");
  const [mounted, setMounted] = useState(false);

  const gaId = integrations?.ga_measurement_id ?? null;
  const gtmId = integrations?.gtm_id ?? null;
  const hasAnalytics = Boolean(gaId || gtmId);

  useEffect(() => {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY);
    if (stored === "accepted" || stored === "rejected") {
      setConsent(stored);
    }
    setMounted(true);
  }, []);

  const acceptCookies = useCallback(() => {
    setConsent("accepted");
    localStorage.setItem(COOKIE_CONSENT_KEY, "accepted");
  }, []);

  const rejectCookies = useCallback(() => {
    setConsent("rejected");
    localStorage.setItem(COOKIE_CONSENT_KEY, "rejected");
  }, []);

  const value = useMemo<AnalyticsContextValue>(
    () => ({
      consent: mounted ? consent : "pending",
      acceptCookies,
      rejectCookies,
      hasAnalytics,
    }),
    [acceptCookies, consent, hasAnalytics, mounted, rejectCookies],
  );

  const shouldLoadScripts = mounted && consent === "accepted" && hasAnalytics;

  return (
    <AnalyticsContext.Provider value={value}>
      {shouldLoadScripts && gtmId ? (
        <>
          <Script id="gtm-init" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');`}
          </Script>
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtmId}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        </>
      ) : null}

      {shouldLoadScripts && gaId && !gtmId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${gaId}');`}
          </Script>
        </>
      ) : null}

      {children}
    </AnalyticsContext.Provider>
  );
}

export function useAnalytics(): AnalyticsContextValue {
  const context = useContext(AnalyticsContext);
  if (!context) {
    throw new Error("useAnalytics must be used within AnalyticsProvider");
  }
  return context;
}
