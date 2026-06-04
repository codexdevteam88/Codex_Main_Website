/**
 * Single blog post page with full CMS SEO metadata.
 */

import { BlogPostClient } from "@/components/pages/BlogPostClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  fetchAllPageContent,
  fetchBlogSettings,
  fetchNavSections,
  fetchPost,
  fetchSeo,
  fetchSettings,
} from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getRequestLocale } from "@/lib/seo/request-locale";
import {
  BREADCRUMB_LABELS,
  buildArticleSchema,
  buildBreadcrumbSchema,
} from "@/lib/seo/structured-data";
import { getLocalizedUrl, getSiteBaseUrl } from "@/lib/seo/site-url";
import { t } from "@/lib/utils";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { slug } = await params;
  const [post, settings, seo] = await Promise.all([
    fetchPost(slug),
    fetchSettings(),
    fetchSeo(),
  ]);

  if (!post) {
    return buildPageMetadata({ locale, settings, seo });
  }

  const metaTitle = t(post.meta_title, locale) || t(post.title, locale);
  const metaDescription =
    t(post.meta_description, locale) || t(post.excerpt, locale);
  const metaKeywords = t(post.meta_keywords, locale) || undefined;

  return buildPageMetadata({
    locale,
    settings,
    seo,
    path: `/blog/${slug}`,
    titleOverride: metaTitle,
    descriptionOverride: metaDescription,
    keywordsOverride: metaKeywords,
    ogImageOverride: post.og_image ?? post.featured_image,
    robotsOverride: post.robots,
    canonicalUrlOverride: post.canonical_url,
    ogType: "article",
    publishedTime: post.published_at,
    modifiedTime: post.updated_at ?? post.published_at,
    articleAuthor: post.author_name,
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const locale = await getRequestLocale();
  const { slug } = await params;

  const [post, content, sections, blogSettings, seo] = await Promise.all([
    fetchPost(slug),
    fetchAllPageContent(),
    fetchNavSections(),
    fetchBlogSettings(),
    fetchSeo(),
  ]);

  if (!post) {
    notFound();
  }

  const baseUrl = getSiteBaseUrl(seo?.canonical_url);
  const articleSchema = buildArticleSchema(post, seo?.canonical_url, locale);
  const breadcrumbSchema = buildBreadcrumbSchema([
    {
      name: BREADCRUMB_LABELS.home[locale],
      url: getLocalizedUrl(baseUrl, "/", locale),
    },
    {
      name: BREADCRUMB_LABELS.blog[locale],
      url: getLocalizedUrl(baseUrl, "/blog", locale),
    },
    {
      name: t(post.title, locale),
      url: getLocalizedUrl(baseUrl, `/blog/${slug}`, locale),
    },
  ]);

  return (
    <>
      <JsonLd data={[articleSchema, breadcrumbSchema]} />
      <BlogPostClient
        post={post}
        settings={content.settings ?? null}
        sections={sections.length ? sections : content.sections ?? null}
        showBlogLink={blogSettings?.show_in_header ?? false}
      />
    </>
  );
}
