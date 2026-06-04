/**
 * Utility helpers for class merging, localization, and formatting.
 */

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Locale, LocalizedString } from "./types";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function t(
  localized: LocalizedString | undefined | null,
  locale: Locale,
  fallback = "",
): string {
  if (!localized) return fallback;
  return localized[locale] || localized.en || localized.ar || fallback;
}

export function getDirection(locale: Locale): "ltr" | "rtl" {
  return locale === "ar" ? "rtl" : "ltr";
}

export function formatWhatsAppUrl(
  phone: string,
  message?: string,
): string {
  const cleaned = phone.replace(/\D/g, "");
  const encodedMessage = message ? encodeURIComponent(message) : "";
  return encodedMessage
    ? `https://wa.me/${cleaned}?text=${encodedMessage}`
    : `https://wa.me/${cleaned}`;
}

export function scrollToSection(sectionId: string): void {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function slugToSectionId(slug: string): string {
  return sectionKeyToDomId(slug);
}

export const LOADING_TEXT: Record<Locale, string> = {
  en: "Loading...",
  ar: "جاري التحميل...",
};

export const EMPTY_TEXT: Record<Locale, string> = {
  en: "No content available.",
  ar: "لا يوجد محتوى متاح.",
};

export const SECTION_SLUGS = {
  hero: "hero",
  about: "about",
  services: "services",
  technologies: "technologies",
  industries: "industries",
  portfolio: "portfolio",
  clients: "clients",
  process: "process",
  whyChooseUs: "why-choose-us",
  digitalMarketing: "digital-marketing",
  faq: "faq",
  contact: "contact",
} as const;

export type SectionSlug = (typeof SECTION_SLUGS)[keyof typeof SECTION_SLUGS];

export function resolveImageUrl(path: string | null | undefined): string | null {
  if (!path) return null;
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  const apiBase =
    process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";
  const base = apiBase.replace(/\/api\/?$/, "");
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

const SECTION_KEY_TO_DOM_ID: Record<string, string> = {
  projects: "portfolio",
  marketing: "digital-marketing",
  faqs: "faq",
};

export function sectionKeyToDomId(key: string): string {
  return SECTION_KEY_TO_DOM_ID[key] ?? key.replace(/^#/, "").trim();
}
