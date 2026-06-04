"use client";

/**
 * Project case study page with gallery, technologies, and metadata.
 */

import { PageShell } from "@/components/layout/PageShell";
import { useLanguage } from "@/lib/i18n";
import type { NavSection, ProjectDetail, SiteSettings } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ArrowLeft, Calendar, ExternalLink, User } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ProjectPageClientProps {
  project: ProjectDetail;
  settings: SiteSettings | null;
  sections: NavSection[] | null;
}

export function ProjectPageClient({
  project,
  settings,
  sections,
}: ProjectPageClientProps) {
  const { t, locale } = useLanguage();

  const galleryImages = [
    ...(project.image_url ? [project.image_url] : []),
    ...project.gallery.filter((img) => img !== project.image_url),
  ];

  return (
    <PageShell settings={settings} sections={sections}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#portfolio"
          className={cn(
            "mb-8 inline-flex items-center gap-2 text-sm font-medium text-brand-teal transition-colors hover:text-brand-dark-navy dark:hover:text-brand-white",
            locale === "ar" && "font-arabic",
          )}
        >
          <ArrowLeft className={cn("h-4 w-4", locale === "ar" && "rotate-180")} />
          {locale === "ar" ? "العودة للأعمال" : "Back to Portfolio"}
        </Link>

        <header className="mb-10">
          <span
            className={cn(
              "mb-4 inline-block rounded-full bg-brand-teal/10 px-4 py-1 text-sm font-medium text-brand-teal",
              locale === "ar" && "font-arabic",
            )}
          >
            {t(project.category)}
          </span>
          <h1
            className={cn(
              "mb-4 text-3xl font-bold text-brand-deep-navy dark:text-brand-white sm:text-4xl lg:text-5xl",
              locale === "ar" && "font-arabic",
            )}
          >
            {t(project.title)}
          </h1>
          <p
            className={cn(
              "max-w-3xl text-lg text-brand-muted dark:text-brand-white/70",
              locale === "ar" && "font-arabic",
            )}
          >
            {t(project.description)}
          </p>

          <div className="mt-6 flex flex-wrap gap-4 text-sm text-brand-muted dark:text-brand-white/60">
            {project.client_name && (
              <span className="inline-flex items-center gap-2">
                <User className="h-4 w-4 text-brand-teal" />
                {project.client_name}
              </span>
            )}
            {project.completed_at && (
              <span className="inline-flex items-center gap-2">
                <Calendar className="h-4 w-4 text-brand-teal" />
                {new Date(project.completed_at).toLocaleDateString(
                  locale === "ar" ? "ar-KW" : "en-US",
                  { year: "numeric", month: "long" },
                )}
              </span>
            )}
          </div>

          {project.project_url && (
            <div className="mt-6">
              <a
                href={project.project_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-teal px-8 py-3 text-lg font-semibold text-brand-white shadow-md shadow-brand-teal/25 transition-all hover:bg-brand-teal/90"
              >
                {locale === "ar" ? "زيارة المشروع" : "Visit Project"}
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          )}
        </header>

        {galleryImages.length > 0 && (
          <section className="mb-12">
            <div className="grid gap-4 sm:grid-cols-2">
              {galleryImages.map((image, index) => (
                <div
                  key={image}
                  className={cn(
                    "relative overflow-hidden rounded-2xl",
                    index === 0 && galleryImages.length > 1 ? "sm:col-span-2 sm:row-span-2" : "",
                    index === 0 ? "aspect-[16/9]" : "aspect-[4/3]",
                  )}
                >
                  <Image
                    src={image}
                    alt={`${t(project.title)} - ${index + 1}`}
                    fill
                    loading={index === 0 ? "eager" : "lazy"}
                    className="object-cover"
                    sizes={
                      index === 0
                        ? "(max-width: 768px) 100vw, 80vw"
                        : "(max-width: 768px) 100vw, 40vw"
                    }
                  />
                </div>
              ))}
            </div>
          </section>
        )}

        {t(project.full_description) && (
          <section className="mb-12">
            <div
              className={cn(
                "cms-content max-w-none text-brand-muted dark:text-brand-white/80",
                locale === "ar" && "font-arabic text-right",
              )}
              dangerouslySetInnerHTML={{ __html: t(project.full_description) }}
            />
          </section>
        )}

        {project.technologies.length > 0 && (
          <section>
            <h2
              className={cn(
                "mb-4 text-xl font-semibold text-brand-deep-navy dark:text-brand-white",
                locale === "ar" && "font-arabic",
              )}
            >
              {locale === "ar" ? "التقنيات المستخدمة" : "Technologies Used"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-xl bg-brand-teal/10 px-4 py-2 text-sm font-medium text-brand-teal"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>
        )}
      </div>
    </PageShell>
  );
}
