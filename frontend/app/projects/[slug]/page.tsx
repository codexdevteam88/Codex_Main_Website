/**
 * Project case study page fetched by slug from CMS API.
 */

import { ProjectPageClient } from "@/components/pages/ProjectPageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  fetchAllPageContent,
  fetchNavSections,
  fetchProject,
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
import { notFound } from "next/navigation";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const locale = await getRequestLocale();
  const { slug } = await params;
  const [project, settings, seo] = await Promise.all([
    fetchProject(slug),
    fetchSettings(),
    fetchSeo(),
  ]);

  if (!project) {
    return buildPageMetadata({ locale, settings, seo });
  }

  return buildPageMetadata({
    locale,
    settings,
    seo,
    path: `/projects/${slug}`,
    titleOverride: t(project.title, locale),
    descriptionOverride: t(project.description, locale),
  });
}

export default async function ProjectPageRoute({ params }: ProjectPageProps) {
  const locale = await getRequestLocale();
  const { slug } = await params;

  const [project, content, sections, seo] = await Promise.all([
    fetchProject(slug),
    fetchAllPageContent(),
    fetchNavSections(),
    fetchSeo(),
  ]);

  if (!project) {
    notFound();
  }

  const baseUrl = getSiteBaseUrl(seo?.canonical_url);
  const breadcrumbSchema = buildBreadcrumbSchema([
    {
      name: BREADCRUMB_LABELS.home[locale],
      url: getLocalizedUrl(baseUrl, "/", locale),
    },
    {
      name: BREADCRUMB_LABELS.projects[locale],
      url: getLocalizedUrl(baseUrl, "/#portfolio", locale),
    },
    {
      name: t(project.title, locale),
      url: getLocalizedUrl(baseUrl, `/projects/${slug}`, locale),
    },
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <ProjectPageClient
        project={project}
        settings={content.settings ?? null}
        sections={sections.length ? sections : content.sections ?? null}
      />
    </>
  );
}
