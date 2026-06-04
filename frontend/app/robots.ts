/**
 * Dynamic robots.txt from CMS SEO settings (robots_index, robots_follow, canonical).
 */

import { fetchSeoRaw } from "@/lib/api";
import { getSiteBaseUrl } from "@/lib/seo/site-url";
import type { MetadataRoute } from "next";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const seo = await fetchSeoRaw();
  const baseUrl = getSiteBaseUrl(seo?.canonical_url);
  const allowIndex = seo?.robots?.index ?? true;

  return {
    rules: {
      userAgent: "*",
      allow: allowIndex ? "/" : undefined,
      disallow: allowIndex ? undefined : "/",
    },
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
