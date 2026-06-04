/**
 * Resolves the public site base URL for canonical links, hreflang, and sitemap.
 */

/**
 * Returns origin without trailing slash (e.g. https://codexdevteam.com).
 */
export function getSiteBaseUrl(canonicalUrl?: string | null): string {
  if (canonicalUrl) {
    try {
      const url = new URL(canonicalUrl);
      return url.origin;
    } catch {
      // fall through to env defaults
    }
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  if (siteUrl) {
    return siteUrl.replace(/\/$/, "");
  }

  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }

  return "http://localhost:3000";
}

/**
 * Builds a locale-aware URL using ?lang=ar (matches client LanguageProvider).
 */
export function getLocalizedUrl(
  baseUrl: string,
  path = "",
  locale: "en" | "ar" = "en",
): string {
  const normalizedPath = path.startsWith("/") ? path : path ? `/${path}` : "";
  const url = `${baseUrl.replace(/\/$/, "")}${normalizedPath || "/"}`;

  if (locale === "ar") {
    const separator = url.includes("?") ? "&" : "?";
    return `${url}${separator}lang=ar`;
  }

  return url;
}

/**
 * hreflang alternates for English and Arabic.
 */
export function getHreflangAlternates(
  baseUrl: string,
  path = "",
): { en: string; ar: string; "x-default": string } {
  const en = getLocalizedUrl(baseUrl, path, "en");
  const ar = getLocalizedUrl(baseUrl, path, "ar");
  return {
    en,
    ar,
    "x-default": en,
  };
}
