/**
 * Service SEO landing page fetched by slug from CMS API.
 */

import { ServicePageClient } from "@/components/pages/ServicePageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  fetchAllPageContent,
  fetchNavSections,
  fetchSeo,
  fetchService,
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
import { notFound } from "next/navigation";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { slug } = await params;
  const [service, settings, seo] = await Promise.all([
    fetchService(slug),
    fetchSettings(),
    fetchSeo(),
  ]);

  if (!service) {
    return buildPageMetadata({ locale, settings, seo });
  }

  const titleSuffix =
    locale === "ar" ? "فريق كودكس للتطوير" : "Codex Development Team";

  return buildPageMetadata({
    locale,
    settings,
    seo,
    path: `/services/${slug}`,
    titleOverride: `${t(service.title, locale)} | ${titleSuffix}`,
    descriptionOverride:
      t(service.short_description, locale) || t(service.description, locale),
  });
}

export default async function ServicePageRoute({ params }: ServicePageProps) {
  const locale = await getRequestLocale();
  const { slug } = await params;

  const [service, content, sections, seo] = await Promise.all([
    fetchService(slug),
    fetchAllPageContent(),
    fetchNavSections(),
    fetchSeo(),
  ]);

  if (!service) {
    notFound();
  }

  const baseUrl = getSiteBaseUrl(seo?.canonical_url);
  const breadcrumbSchema = buildBreadcrumbSchema([
    {
      name: BREADCRUMB_LABELS.home[locale],
      url: getLocalizedUrl(baseUrl, "/", locale),
    },
    {
      name: BREADCRUMB_LABELS.services[locale],
      url: getLocalizedUrl(baseUrl, "/#services", locale),
    },
    {
      name: t(service.title, locale),
      url: getLocalizedUrl(baseUrl, `/services/${slug}`, locale),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ServicePageClient
        service={service}
        settings={content.settings ?? null}
        sections={sections.length ? sections : content.sections ?? null}
      />
    </>
  );
}
