"use client";

/**
 * Language switcher toggle between English and Arabic.
 */

import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Languages } from "lucide-react";

export function LanguageSwitcher({ className }: { className?: string }) {
  const { locale, setLocale } = useLanguage();

  return (
    <div
      className={cn(
        "flex items-center gap-1 rounded-xl border border-brand-teal/20 bg-white/50 p-1 dark:border-brand-teal/30 dark:bg-brand-dark-navy/50",
        className,
      )}
      role="group"
      aria-label="Language switcher"
    >
      <Languages className="mx-1 hidden h-4 w-4 text-brand-teal sm:block" />
      <button
        type="button"
        onClick={() => setLocale("en")}
        className={cn(
          "rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors",
          locale === "en"
            ? "bg-brand-teal text-brand-white"
            : "text-brand-muted hover:text-brand-teal dark:text-brand-white/70",
        )}
        aria-pressed={locale === "en"}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLocale("ar")}
        className={cn(
          "rounded-lg px-2.5 py-1 text-xs font-semibold font-arabic transition-colors",
          locale === "ar"
            ? "bg-brand-teal text-brand-white"
            : "text-brand-muted hover:text-brand-teal dark:text-brand-white/70",
        )}
        aria-pressed={locale === "ar"}
      >
        AR
      </button>
    </div>
  );
}
