/**
 * Blog listing page with server-side pagination, tag filtering, and CMS-driven SEO.
 */

import { BlogListClient } from "@/components/pages/BlogListClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  fetchAllPageContent,
  fetchBlogSettings,
  fetchNavSections,
  fetchPosts,
  fetchPostTags,
  fetchSeo,
  fetchSettings,
} from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getRequestLocale } from "@/lib/seo/request-locale";
import {
  BREADCRUMB_LABELS,
  buildBreadcrumbSchema,
} from "@/lib/seo/structured-data";
import { getLocalizedUrl, getSiteBaseUrl } from "@/lib/seo/site-url";
import { t } from "@/lib/utils";
import type { Metadata } from "next";

interface BlogPageProps {
  searchParams: Promise<{ page?: string; tag?: string }>;
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { tag: activeTag } = await searchParams;

  const [settings, seo, blogSettings] = await Promise.all([
    fetchSettings(),
    fetchSeo(),
    fetchBlogSettings(),
  ]);

  const baseTitle =
    blogSettings
      ? t(blogSettings.meta_title, locale) || t(blogSettings.page_title, locale)
      : locale === "ar"
        ? "المدونة | فريق كودكس"
        : "Blog | Codex Development Team";
  const baseDescription =
    blogSettings
      ? t(blogSettings.meta_description, locale) ||
        t(blogSettings.page_description, locale)
      : locale === "ar"
        ? "أحدث المقالات والرؤى من فريق Codex"
        : "Latest articles and insights from Codex Development Team.";

  const titleOverride = activeTag ? `${baseTitle} | ${activeTag}` : baseTitle;

  if (!blogSettings) {
    return buildPageMetadata({
      locale,
      settings,
      seo,
      path: "/blog",
      titleOverride,
      descriptionOverride: baseDescription,
    });
  }

  return buildPageMetadata({
    locale,
    settings,
    seo,
    path: "/blog",
    titleOverride,
    descriptionOverride: baseDescription,
    keywordsOverride: t(blogSettings.meta_keywords, locale) || undefined,
    ogImageOverride: blogSettings.og_image,
  });
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const locale = await getRequestLocale();
  const { page: pageParam, tag: tagParam } = await searchParams;
  const currentPage = Math.max(1, Number(pageParam) || 1);
  const activeTag = tagParam?.trim() || undefined;

  const [postsResult, tags, content, sections, blogSettings, seo] =
    await Promise.all([
      fetchPosts(currentPage, 12, activeTag),
      fetchPostTags(),
      fetchAllPageContent(),
      fetchNavSections(),
      fetchBlogSettings(),
      fetchSeo(),
    ]);

  const posts = postsResult?.data ?? [];
  const meta = postsResult?.meta ?? {
    current_page: 1,
    last_page: 1,
    per_page: 12,
    total: 0,
  };

  const baseUrl = getSiteBaseUrl(seo?.canonical_url);
  const breadcrumbSchema = buildBreadcrumbSchema([
    {
      name: BREADCRUMB_LABELS.home[locale],
      url: getLocalizedUrl(baseUrl, "/", locale),
    },
    {
      name: BREADCRUMB_LABELS.blog[locale],
      url: getLocalizedUrl(baseUrl, "/blog", locale),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <BlogListClient
      posts={posts}
      meta={meta}
      tags={tags}
      activeTag={activeTag}
      blogSettings={blogSettings}
      settings={content.settings ?? null}
      sections={sections.length ? sections : content.sections ?? null}
      showBlogLink={blogSettings?.show_in_header ?? false}
      />
    </>
  );
}
