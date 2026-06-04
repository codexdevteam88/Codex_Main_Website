/**
 * Dynamic sitemap: homepage, blog posts, projects, and legal pages when API returns them.
 */

import {
  fetchLegalPages,
  fetchPosts,
  fetchProjectsList,
  fetchServicesList,
  fetchSeoRaw,
} from "@/lib/api";
import { getHreflangAlternates, getSiteBaseUrl } from "@/lib/seo/site-url";
import type { MetadataRoute } from "next";

type SitemapEntryInput = Omit<MetadataRoute.Sitemap[number], "url" | "alternates">;

/**
 * Attaches en/ar hreflang alternates to a sitemap entry using ?lang=ar for Arabic.
 */
function withHreflang(
  baseUrl: string,
  path: string,
  entry: SitemapEntryInput,
): MetadataRoute.Sitemap[number] {
  const { en, ar } = getHreflangAlternates(baseUrl, path);
  return {
    ...entry,
    url: en,
    alternates: {
      languages: {
        en,
        ar,
      },
    },
  };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const seo = await fetchSeoRaw();
  const baseUrl = getSiteBaseUrl(seo?.canonical_url);
  const now = new Date();

  const entries: MetadataRoute.Sitemap = [
    withHreflang(baseUrl, "", {
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    }),
    withHreflang(baseUrl, "/blog", {
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.8,
    }),
  ];

  const [postsResult, projects, legalPages, services] = await Promise.all([
    fetchPosts(1, 100),
    fetchProjectsList(),
    fetchLegalPages(),
    fetchServicesList(),
  ]);

  const posts = postsResult?.data;

  if (posts?.length) {
    for (const post of posts) {
      if (!post.slug) continue;
      entries.push(
        withHreflang(baseUrl, `/blog/${post.slug}`, {
          lastModified: post.published_at ? new Date(post.published_at) : now,
          changeFrequency: "monthly",
          priority: 0.7,
        }),
      );
    }
  }

  if (projects?.length) {
    for (const project of projects) {
      if (!project.slug) continue;
      entries.push(
        withHreflang(baseUrl, `/projects/${project.slug}`, {
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.8,
        }),
      );
    }
  }

  if (services?.length) {
    for (const service of services) {
      if (!service.slug) continue;
      entries.push(
        withHreflang(baseUrl, `/services/${service.slug}`, {
          lastModified: now,
          changeFrequency: "monthly",
          priority: 0.85,
        }),
      );
    }
  }

  if (legalPages?.length) {
    for (const page of legalPages) {
      if (!page.slug) continue;
      entries.push(
        withHreflang(baseUrl, `/legal/${page.slug}`, {
          lastModified: page.updated_at ? new Date(page.updated_at) : now,
          changeFrequency: "yearly",
          priority: 0.3,
        }),
      );
    }
  }

  return entries;
}
