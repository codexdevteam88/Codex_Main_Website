"use client";

/**
 * Cookie consent banner with EN/AR copy via locale context.
 */

import { useAnalytics } from "@/components/analytics/AnalyticsProvider";
import { Button } from "@/components/ui/Button";
import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Cookie } from "lucide-react";

const COPY = {
  en: {
    title: "We use cookies",
    description:
      "We use cookies and analytics to improve your experience. You can accept or decline optional cookies.",
    accept: "Accept",
    reject: "Decline",
  },
  ar: {
    title: "نستخدم ملفات تعريف الارتباط",
    description:
      "نستخدم ملفات تعريف الارتباط والتحليلات لتحسين تجربتك. يمكنك قبول أو رفض ملفات تعريف الارتباط الاختيارية.",
    accept: "قبول",
    reject: "رفض",
  },
};

export function CookieConsent() {
  const { locale } = useLanguage();
  const { consent, acceptCookies, rejectCookies, hasAnalytics } = useAnalytics();

  if (!hasAnalytics || consent !== "pending") {
    return null;
  }

  const copy = COPY[locale];

  return (
    <div
      role="dialog"
      aria-labelledby="cookie-consent-title"
      aria-describedby="cookie-consent-description"
      className="fixed inset-x-0 bottom-0 z-[100] border-t border-brand-teal/20 bg-white/95 p-4 shadow-2xl backdrop-blur-md dark:bg-brand-deep-navy/95 sm:p-6"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <Cookie className="mt-0.5 h-6 w-6 shrink-0 text-brand-teal" />
          <div>
            <h2
              id="cookie-consent-title"
              className={cn(
                "mb-1 font-semibold text-brand-deep-navy dark:text-brand-white",
                locale === "ar" && "font-arabic",
              )}
            >
              {copy.title}
            </h2>
            <p
              id="cookie-consent-description"
              className={cn(
                "text-sm text-brand-muted dark:text-brand-white/70",
                locale === "ar" && "font-arabic",
              )}
            >
              {copy.description}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-3">
          <Button variant="outline" size="sm" onClick={rejectCookies}>
            {copy.reject}
          </Button>
          <Button size="sm" onClick={acceptCookies}>
            {copy.accept}
          </Button>
        </div>
      </div>
    </div>
  );
}
