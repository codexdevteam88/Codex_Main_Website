/**
 * Builds Next.js Metadata per locale from CMS SEO and site settings.
 */

import type { SeoApi } from "@/lib/assemble-content";
import { getHreflangAlternates, getSiteBaseUrl } from "@/lib/seo/site-url";
import type { Locale, LocalizedString, SeoRobots, SiteSettings } from "@/lib/types";
import { resolveImageUrl, t } from "@/lib/utils";
import type { Metadata } from "next";

const DEFAULT_TITLE = "Codex Development Team";
const DEFAULT_DESCRIPTION =
  "Custom software development, web, mobile, and ERP solutions.";

export interface BuildMetadataOptions {
  locale?: Locale;
  path?: string;
  settings?: SiteSettings | null;
  seo?: SeoApi | null;
  titleOverride?: string | LocalizedString;
  descriptionOverride?: string | LocalizedString;
  keywordsOverride?: string | LocalizedString;
  ogImageOverride?: string | null;
  robotsOverride?: SeoRobots;
  canonicalUrlOverride?: string | null;
  ogType?: "website" | "article";
  publishedTime?: string | null;
  modifiedTime?: string | null;
  articleAuthor?: string | null;
}

/**
 * Resolves a plain string or LocalizedString override for the active locale.
 */
function resolveLocalizedOverride(
  value: string | LocalizedString | undefined,
  locale: Locale,
): string | undefined {
  if (value === undefined) return undefined;
  if (typeof value === "string") return value;
  return t(value, locale) || undefined;
}

/**
 * Generates page metadata with bilingual alternates and robots from CMS.
 */
export function buildPageMetadata(options: BuildMetadataOptions = {}): Metadata {
  const locale = options.locale ?? "en";
  const path = options.path ?? "";
  const settings = options.settings ?? null;
  const seo = options.seo ?? null;

  const baseUrl = getSiteBaseUrl(options.canonicalUrlOverride ?? seo?.canonical_url);
  const languages = getHreflangAlternates(baseUrl, path);
  const canonical =
    options.canonicalUrlOverride ??
    (locale === "ar" ? languages.ar : languages.en);

  const titleOverride = resolveLocalizedOverride(options.titleOverride, locale);
  const descriptionOverride = resolveLocalizedOverride(
    options.descriptionOverride,
    locale,
  );
  const keywordsOverride = resolveLocalizedOverride(options.keywordsOverride, locale);

  const title =
    titleOverride ??
    (seo?.meta_title
      ? t(seo.meta_title, locale, DEFAULT_TITLE)
      : settings?.seo?.title
        ? t(settings.seo.title, locale, DEFAULT_TITLE)
        : DEFAULT_TITLE);

  const description =
    descriptionOverride ??
    (seo?.meta_description
      ? t(seo.meta_description, locale, DEFAULT_DESCRIPTION)
      : settings?.seo?.description
        ? t(settings.seo.description, locale, DEFAULT_DESCRIPTION)
        : DEFAULT_DESCRIPTION);

  const keywordsRaw =
    keywordsOverride ??
    seo?.meta_keywords ??
    settings?.seo?.keywords;
  const keywords = keywordsRaw
    ? (typeof keywordsRaw === "string"
        ? keywordsRaw
        : t(keywordsRaw, locale, ""))
        .split(",")
        .map((k) => k.trim())
        .filter(Boolean)
    : undefined;

  const ogImage = resolveImageUrl(
    options.ogImageOverride ?? seo?.og_image ?? settings?.seo?.og_image,
  );

  const robotsDirective = options.robotsOverride ?? seo?.robots;
  const robots =
    robotsDirective !== undefined
      ? {
          index: robotsDirective.index,
          follow: robotsDirective.follow,
        }
      : undefined;

  const googleVerification =
    options.seo?.google_site_verification ??
    settings?.seo?.google_site_verification ??
    null;

  return {
    metadataBase: new URL(baseUrl),
    title,
    description: description || undefined,
    keywords: keywords?.length ? keywords : undefined,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: options.ogType ?? "website",
      locale: locale === "ar" ? "ar_EG" : "en_US",
      alternateLocale: locale === "ar" ? ["en_US"] : ["ar_EG"],
      url: canonical,
      title,
      description: description || undefined,
      images: ogImage ? [{ url: ogImage }] : undefined,
      ...(options.ogType === "article"
        ? {
            publishedTime: options.publishedTime ?? undefined,
            modifiedTime: options.modifiedTime ?? undefined,
            authors: options.articleAuthor ? [options.articleAuthor] : undefined,
          }
        : {}),
    },
    twitter: seo?.twitter_handle
      ? {
          card: "summary_large_image",
          site: seo.twitter_handle,
          title,
          description: description || undefined,
          images: ogImage ? [ogImage] : undefined,
        }
      : undefined,
    robots,
    verification: googleVerification
      ? { google: googleVerification }
      : undefined,
    icons: settings?.favicon_url
      ? { icon: settings.favicon_url }
      : undefined,
  };
}

/**
 * Same as buildPageMetadata with explicit locale for generateMetadata callers.
 */
export function buildLocalizedPageMetadata(
  options: BuildMetadataOptions & { locale?: Locale },
): Metadata {
  return buildPageMetadata(options);
}
