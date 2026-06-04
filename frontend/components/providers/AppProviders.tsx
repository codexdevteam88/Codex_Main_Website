"use client";

/**
 * Root application providers combining theme, language, analytics, and integrations.
 */

import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { CookieConsent } from "@/components/analytics/CookieConsent";
import { LiveChat } from "@/components/integrations/LiveChat";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { LanguageProvider } from "@/lib/i18n";
import type { Locale, SiteIntegrations } from "@/lib/types";
import type { ReactNode } from "react";

interface AppProvidersProps {
  children: ReactNode;
  defaultLocale?: Locale;
  integrations?: SiteIntegrations | null;
}

export function AppProviders({
  children,
  defaultLocale = "en",
  integrations,
}: AppProvidersProps) {
  return (
    <ThemeProvider>
      <LanguageProvider defaultLocale={defaultLocale}>
        <AnalyticsProvider integrations={integrations}>
          {children}
          <CookieConsent />
          <LiveChat script={integrations?.live_chat_script} />
        </AnalyticsProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
