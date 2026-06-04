"use client";

/**
 * Blog listing page with paginated post cards, tag filters, and CMS-managed header copy.
 */

import { PageShell } from "@/components/layout/PageShell";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { useLanguage } from "@/lib/i18n";
import type {
  BlogPost,
  BlogSettings,
  NavSection,
  PaginatedMeta,
  SiteSettings,
} from "@/lib/types";
import { cn, EMPTY_TEXT } from "@/lib/utils";
import { Calendar, ChevronLeft, ChevronRight, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BlogListClientProps {
  posts: BlogPost[];
  meta: PaginatedMeta;
  tags: string[];
  activeTag?: string;
  blogSettings: BlogSettings | null;
  settings: SiteSettings | null;
  sections: NavSection[] | null;
  showBlogLink?: boolean;
}

function buildBlogListHref(page?: number, tag?: string): string {
  const params = new URLSearchParams();
  if (tag) {
    params.set("tag", tag);
  }
  if (page && page > 1) {
    params.set("page", String(page));
  }
  const query = params.toString();
  return query ? `/blog?${query}` : "/blog";
}

export function BlogListClient({
  posts,
  meta,
  tags,
  activeTag,
  blogSettings,
  settings,
  sections,
  showBlogLink = false,
}: BlogListClientProps) {
  const { t, locale } = useLanguage();

  const formatDate = (date: string | null) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString(locale === "ar" ? "ar-KW" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const pageBadge = blogSettings
    ? t(blogSettings.page_badge)
    : locale === "ar"
      ? "المدونة"
      : "Blog";
  const pageTitle = blogSettings
    ? t(blogSettings.page_title)
    : locale === "ar"
      ? "المدونة"
      : "Blog";
  const pageSubtitle = blogSettings ? t(blogSettings.page_subtitle) : "";
  const pageDescription = blogSettings
    ? t(blogSettings.page_description)
    : locale === "ar"
      ? "آخر المقالات والأخبار من فريق Codex"
      : "Latest articles and insights from Codex Team";

  const isTagActive = (tag: string | null) => {
    if (!tag) {
      return !activeTag;
    }
    return activeTag?.toLowerCase() === tag.toLowerCase();
  };

  const emptyMessage =
    activeTag && locale === "ar"
      ? `لا توجد مقالات بوسم «${activeTag}».`
      : activeTag
        ? `No posts found for tag "${activeTag}".`
        : EMPTY_TEXT[locale];

  return (
    <PageShell
      settings={settings}
      sections={sections}
      showBlogLink={showBlogLink}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <header className="mb-12 text-center">
          {pageBadge && (
            <p
              className={cn(
                "mb-3 text-sm font-semibold uppercase tracking-wider text-brand-teal",
                locale === "ar" && "font-arabic",
              )}
            >
              {pageBadge}
            </p>
          )}
          <h1
            className={cn(
              "text-3xl font-bold text-brand-deep-navy dark:text-brand-white sm:text-4xl",
              locale === "ar" && "font-arabic",
            )}
          >
            {pageTitle}
          </h1>
          {pageSubtitle && (
            <p
              className={cn(
                "mt-2 text-lg font-medium text-brand-dark-navy/80 dark:text-brand-white/90",
                locale === "ar" && "font-arabic",
              )}
            >
              {pageSubtitle}
            </p>
          )}
          {pageDescription && (
            <p
              className={cn(
                "mx-auto mt-3 max-w-2xl text-brand-muted dark:text-brand-white/70",
                locale === "ar" && "font-arabic",
              )}
            >
              {pageDescription}
            </p>
          )}
        </header>

        {(tags.length > 0 || activeTag) && (
          <nav
            className="mb-10 flex flex-wrap items-center justify-center gap-2"
            aria-label={locale === "ar" ? "تصفية الوسوم" : "Filter by tag"}
          >
            <Link
              href={buildBlogListHref()}
              className={cn(
                "rounded-full px-3 py-1 text-sm font-medium transition-colors",
                isTagActive(null)
                  ? "bg-brand-teal text-white"
                  : "bg-brand-teal/10 text-brand-teal hover:bg-brand-teal/20",
              )}
            >
              {locale === "ar" ? "الكل" : "All"}
            </Link>
            {tags.map((tag) => (
              <Link
                key={tag}
                href={buildBlogListHref(undefined, tag)}
                className={cn(
                  "rounded-full px-3 py-1 text-sm font-medium transition-colors",
                  isTagActive(tag)
                    ? "bg-brand-teal text-white"
                    : "bg-brand-teal/10 text-brand-teal hover:bg-brand-teal/20",
                )}
              >
                {tag}
              </Link>
            ))}
          </nav>
        )}

        {posts.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card hover className="h-full overflow-hidden p-0">
                  {post.featured_image && (
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={post.featured_image}
                        alt={t(post.title)}
                        fill
                        loading="lazy"
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="mb-2 flex flex-wrap items-center gap-3 text-xs text-brand-muted">
                      {post.published_at && (
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(post.published_at)}
                        </span>
                      )}
                      {post.reading_time_minutes && post.reading_time_minutes > 0 && (
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          {locale === "ar"
                            ? `${post.reading_time_minutes} د`
                            : `${post.reading_time_minutes} min`}
                        </span>
                      )}
                    </div>
                    <CardTitle className={cn("mb-2", locale === "ar" && "font-arabic")}>
                      {t(post.title)}
                    </CardTitle>
                    <CardDescription className={locale === "ar" ? "font-arabic" : ""}>
                      {t(post.excerpt)}
                    </CardDescription>
                    {post.tags && post.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-brand-teal/10 px-2 py-0.5 text-xs text-brand-teal"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <p
            className={cn(
              "text-center text-brand-muted",
              locale === "ar" && "font-arabic",
            )}
          >
            {emptyMessage}
          </p>
        )}

        {meta.last_page > 1 && (
          <nav
            className="mt-12 flex items-center justify-center gap-4"
            aria-label={locale === "ar" ? "ترقيم الصفحات" : "Pagination"}
          >
            {meta.current_page > 1 ? (
              <Link
                href={buildBlogListHref(meta.current_page - 1, activeTag)}
                className="inline-flex items-center gap-1 rounded-xl border border-brand-teal/20 px-4 py-2 text-sm font-medium text-brand-teal transition-colors hover:bg-brand-teal/10"
              >
                <ChevronLeft className={cn("h-4 w-4", locale === "ar" && "rotate-180")} />
                {locale === "ar" ? "السابق" : "Previous"}
              </Link>
            ) : null}

            <span className="text-sm text-brand-muted">
              {locale === "ar"
                ? `صفحة ${meta.current_page} من ${meta.last_page}`
                : `Page ${meta.current_page} of ${meta.last_page}`}
            </span>

            {meta.current_page < meta.last_page ? (
              <Link
                href={buildBlogListHref(meta.current_page + 1, activeTag)}
                className="inline-flex items-center gap-1 rounded-xl border border-brand-teal/20 px-4 py-2 text-sm font-medium text-brand-teal transition-colors hover:bg-brand-teal/10"
              >
                {locale === "ar" ? "التالي" : "Next"}
                <ChevronRight className={cn("h-4 w-4", locale === "ar" && "rotate-180")} />
              </Link>
            ) : null}
          </nav>
        )}
      </div>
    </PageShell>
  );
}
