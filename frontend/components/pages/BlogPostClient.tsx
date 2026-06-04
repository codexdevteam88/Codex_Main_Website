"use client";

/**
 * Single blog post page with rich content, tags, and reading time.
 */

import { PageShell } from "@/components/layout/PageShell";
import { useLanguage } from "@/lib/i18n";
import type { BlogPost, NavSection, SiteSettings } from "@/lib/types";
import { cn, t as translateField } from "@/lib/utils";
import { ArrowLeft, Calendar, Clock, Tag, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface BlogPostClientProps {
  post: BlogPost;
  settings: SiteSettings | null;
  sections: NavSection[] | null;
  showBlogLink?: boolean;
}

export function BlogPostClient({
  post,
  settings,
  sections,
  showBlogLink = false,
}: BlogPostClientProps) {
  const { t, locale } = useLanguage();

  const formatDate = (date: string | null) => {
    if (!date) return "";
    return new Date(date).toLocaleDateString(locale === "ar" ? "ar-KW" : "en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const focusKeyword = post.focus_keyword
    ? translateField(post.focus_keyword, locale)
    : "";

  return (
    <PageShell
      settings={settings}
      sections={sections}
      showBlogLink={showBlogLink}
    >
      <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/blog"
          className={cn(
            "mb-8 inline-flex items-center gap-2 text-sm font-medium text-brand-teal transition-colors hover:text-brand-dark-navy dark:hover:text-brand-white",
            locale === "ar" && "font-arabic",
          )}
        >
          <ArrowLeft className={cn("h-4 w-4", locale === "ar" && "rotate-180")} />
          {locale === "ar" ? "العودة للمدونة" : "Back to Blog"}
        </Link>

        <header className="mb-10">
          {post.tags && post.tags.length > 0 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1 rounded-full bg-brand-teal/10 px-3 py-1 text-xs font-medium text-brand-teal"
                >
                  <Tag className="h-3 w-3" />
                  {tag}
                </span>
              ))}
            </div>
          )}

          <h1
            className={cn(
              "mb-4 text-3xl font-bold text-brand-deep-navy dark:text-brand-white sm:text-4xl lg:text-5xl",
              locale === "ar" && "font-arabic",
            )}
          >
            {t(post.title)}
          </h1>

          <div className="flex flex-wrap gap-4 text-sm text-brand-muted dark:text-brand-white/60">
            {post.published_at && (
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand-teal" />
                <time dateTime={post.published_at}>{formatDate(post.published_at)}</time>
              </span>
            )}
            {post.reading_time_minutes && post.reading_time_minutes > 0 && (
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-brand-teal" />
                {locale === "ar"
                  ? `${post.reading_time_minutes} دقيقة قراءة`
                  : `${post.reading_time_minutes} min read`}
              </span>
            )}
            {post.author_name && (
              <span className="inline-flex items-center gap-2">
                <User className="h-4 w-4 text-brand-teal" />
                {post.author_name}
              </span>
            )}
          </div>

          {focusKeyword && (
            <p className="mt-3 text-xs text-brand-muted/80">
              {locale === "ar" ? "الكلمة المفتاحية:" : "Focus keyword:"}{" "}
              <span className="font-medium text-brand-teal">{focusKeyword}</span>
            </p>
          )}
        </header>

        {post.featured_image && (
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={post.featured_image}
              alt={t(post.title)}
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
            />
          </div>
        )}

        {post.content && (
          <div
            className={cn(
              "cms-content max-w-none text-brand-muted dark:text-brand-white/80",
              locale === "ar" && "font-arabic text-right",
            )}
            dangerouslySetInnerHTML={{ __html: t(post.content) }}
          />
        )}
      </article>
    </PageShell>
  );
}
