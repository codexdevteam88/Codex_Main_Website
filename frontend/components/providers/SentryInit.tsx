"use client";

import { useEffect } from "react";

/**
 * Loads Sentry client SDK when NEXT_PUBLIC_SENTRY_DSN is configured.
 */
export function SentryInit() {
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_SENTRY_DSN) {
      void import("@/sentry.client.config");
    }
  }, []);

  return null;
}
