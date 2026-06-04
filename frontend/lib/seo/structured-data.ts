/**
 * Builds supplemental JSON-LD for homepage SEO, breadcrumbs, and blog posts.
 */

import type { FaqItem, Locale, ServiceItem } from "@/lib/types";
import { t } from "@/lib/utils";
import { getSiteBaseUrl } from "@/lib/seo/site-url";

type JsonLdNode = Record<string, unknown>;

const ORG_NAME = "Codex Development Team";

const BREADCRUMB_LABELS: Record<
  "home" | "blog" | "services" | "projects",
  Record<Locale, string>
> = {
  home: { en: "Home", ar: "الرئيسية" },
  blog: { en: "Blog", ar: "المدونة" },
  services: { en: "Services", ar: "الخدمات" },
  projects: { en: "Projects", ar: "المشاريع" },
};

/**
 * Heuristic: treat author names containing org-like tokens as Organization.
 */
function looksLikeOrganization(name: string): boolean {
  return /\b(team|inc|llc|ltd|corp|company|co\.|development|studio|agency|group|solutions|services)\b/i.test(
    name,
  );
}

/**
 * Builds BreadcrumbList JSON-LD for detail pages.
 */
export function buildBreadcrumbSchema(
  items: { name: string; url: string }[],
): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * @deprecated FAQ rich results are restricted to gov/health sites. Do not use on homepage.
 */
export function buildFaqSchema(faqs: FaqItem[] | null | undefined): JsonLdNode | null {
  const faqEntities = (faqs ?? [])
    .filter((faq) => faq.question.en && faq.answer.en)
    .slice(0, 12)
    .map((faq) => ({
      "@type": "Question",
      name: faq.question.en,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer.en.replace(/<[^>]+>/g, " ").trim(),
      },
    }));

  if (faqEntities.length === 0) return null;

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqEntities,
  };
}

/**
 * Builds Service JSON-LD nodes for top services (internal linking signal).
 */
export function buildServiceListSchema(
  services: ServiceItem[] | null | undefined,
  canonicalUrl?: string | null,
): JsonLdNode[] {
  const baseUrl = getSiteBaseUrl(canonicalUrl);

  return (services ?? [])
    .filter((service) => service.slug)
    .slice(0, 12)
    .map((service) => ({
      "@context": "https://schema.org",
      "@type": "Service",
      name: service.title.en,
      description: service.description.en,
      provider: {
        "@type": "Organization",
        name: ORG_NAME,
        url: baseUrl,
      },
      url: `${baseUrl}/services/${service.slug}`,
      areaServed: ["EG", "KW", "SA", "AE", "QA", "BH", "OM"],
    }));
}

/**
 * Builds BlogPosting JSON-LD for a single blog post.
 */
export function buildArticleSchema(
  post: {
    title: { en: string; ar?: string };
    excerpt: { en: string; ar?: string };
    slug: string;
    featured_image?: string | null;
    og_image?: string | null;
    author_name?: string | null;
    published_at?: string | null;
    updated_at?: string | null;
  },
  canonicalUrl?: string | null,
  locale: Locale = "en",
): JsonLdNode {
  const baseUrl = getSiteBaseUrl(canonicalUrl);
  const image = post.og_image ?? post.featured_image;
  const authorName = post.author_name?.trim() || ORG_NAME;

  const author = looksLikeOrganization(authorName)
    ? {
        "@type": "Organization" as const,
        name: authorName,
        url: baseUrl,
      }
    : {
        "@type": "Person" as const,
        name: authorName,
      };

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: t(post.title, locale),
    description: t(post.excerpt, locale),
    inLanguage: locale,
    image: image ? [image] : undefined,
    author,
    publisher: {
      "@type": "Organization",
      name: ORG_NAME,
      url: baseUrl,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/logo.png`,
      },
    },
    datePublished: post.published_at ?? undefined,
    dateModified: post.updated_at ?? post.published_at ?? undefined,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${baseUrl}/blog/${post.slug}`,
    },
  };
}

export { BREADCRUMB_LABELS };
