"use client";

/**
 * Internationalization context and hooks for EN/AR with RTL/LTR support.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Locale, LocalizedString } from "./types";
import { getDirection, t as translateText } from "./utils";

const LOCALE_STORAGE_KEY = "codex-locale";

interface LanguageContextValue {
  locale: Locale;
  direction: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (localized: LocalizedString | undefined | null, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

interface LanguageProviderProps {
  children: ReactNode;
  defaultLocale?: Locale;
}

export function LanguageProvider({
  children,
  defaultLocale = "en",
}: LanguageProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(defaultLocale);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const langParam = params.get("lang");
    if (langParam === "en" || langParam === "ar") {
      setLocaleState(langParam);
      localStorage.setItem(LOCALE_STORAGE_KEY, langParam);
    } else {
      const stored = localStorage.getItem(LOCALE_STORAGE_KEY) as Locale | null;
      if (stored === "en" || stored === "ar") {
        setLocaleState(stored);
      }
    }
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const direction = getDirection(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = direction;
    localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  }, [locale, mounted]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  const t = useCallback(
    (localized: LocalizedString | undefined | null, fallback = "") =>
      translateText(localized, locale, fallback),
    [locale],
  );

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      direction: getDirection(locale),
      setLocale,
      toggleLocale,
      t,
    }),
    [locale, setLocale, toggleLocale, t],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
}

export function useLocalizedText(
  localized: LocalizedString | undefined | null,
  fallback = "",
): string {
  const { locale } = useLanguage();
  return translateText(localized, locale, fallback);
}

export type { Locale };
