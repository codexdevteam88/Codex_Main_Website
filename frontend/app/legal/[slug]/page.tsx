/**
 * Legal page route — privacy policy, terms of service, etc.
 */

import { LegalPageClient } from "@/components/pages/LegalPageClient";
import {
  fetchAllPageContent,
  fetchLegalPage,
  fetchNavSections,
  fetchSeo,
  fetchSettings,
} from "@/lib/api";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { getRequestLocale } from "@/lib/seo/request-locale";
import { t } from "@/lib/utils";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface LegalPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: LegalPageProps): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { slug } = await params;
  const [page, settings, seo] = await Promise.all([
    fetchLegalPage(slug),
    fetchSettings(),
    fetchSeo(),
  ]);

  if (!page) {
    return buildPageMetadata({ locale, settings, seo });
  }

  return buildPageMetadata({
    locale,
    settings,
    seo,
    path: `/legal/${slug}`,
    titleOverride: t(page.title, locale),
    descriptionOverride: t(page.title, locale),
  });
}

export default async function LegalPageRoute({ params }: LegalPageProps) {
  const { slug } = await params;
  const [page, content, sections] = await Promise.all([
    fetchLegalPage(slug),
    fetchAllPageContent(),
    fetchNavSections(),
  ]);

  if (!page) {
    notFound();
  }

  return (
    <LegalPageClient
      page={page}
      settings={content.settings ?? null}
      sections={sections.length ? sections : content.sections ?? null}
    />
  );
}
