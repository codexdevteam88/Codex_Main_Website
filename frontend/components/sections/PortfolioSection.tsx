"use client";

/**
 * Portfolio section with project showcase cards linking to case studies.
 */

import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { PortfolioContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface PortfolioSectionProps {
  content: PortfolioContent | null;
}

export function PortfolioSection({ content }: PortfolioSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;

  return (
    <SectionWrapper id="portfolio" background="alt">
      <SectionHeader
        loading={loading}
        badge={content ? t(content.badge) : undefined}
        title={content ? t(content.title) : LOADING_TEXT[locale]}
        subtitle={content ? t(content.subtitle) : undefined}
        description={content ? t(content.description) : undefined}
      />

      {!loading && (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.length > 0 ? (
            content.items.map((project) => {
              const imageUrl = resolveImageUrl(project.image_url);
              const caseStudyHref = project.slug ? `/projects/${project.slug}` : null;
              const useCaseStudyLink = project.is_featured && caseStudyHref;
              const externalUrl = !useCaseStudyLink ? project.project_url : null;

              const card = (
                <Card hover className="group h-full overflow-hidden p-0">
                  <div className="relative h-52 overflow-hidden">
                    {imageUrl ? (
                      <Image
                        src={imageUrl}
                        alt={t(project.title)}
                        fill
                        loading="lazy"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-brand-teal/10">
                        <span className="text-brand-muted">{EMPTY_TEXT[locale]}</span>
                      </div>
                    )}
                    {(useCaseStudyLink || externalUrl) && (
                      <div className="absolute end-4 top-4 rounded-full bg-brand-teal p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                        <ExternalLink className="h-4 w-4" />
                      </div>
                    )}
                  </div>
                  <div className="p-6">
                    <span
                      className={cn(
                        "mb-2 inline-block rounded-full bg-brand-teal/10 px-3 py-0.5 text-xs font-medium text-brand-teal",
                        locale === "ar" && "font-arabic",
                      )}
                    >
                      {t(project.category)}
                    </span>
                    <CardTitle className={cn("mb-2", locale === "ar" && "font-arabic")}>
                      {t(project.title)}
                    </CardTitle>
                    <CardDescription className={locale === "ar" ? "font-arabic" : ""}>
                      {t(project.description)}
                    </CardDescription>
                    {project.technologies.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg bg-brand-dark-navy/5 px-2 py-1 text-xs font-medium text-brand-muted dark:bg-brand-white/10 dark:text-brand-white/70"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </Card>
              );

              if (useCaseStudyLink) {
                return (
                  <Link key={project.id} href={caseStudyHref}>
                    {card}
                  </Link>
                );
              }

              if (externalUrl) {
                return (
                  <a
                    key={project.id}
                    href={externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {card}
                  </a>
                );
              }

              return <div key={project.id}>{card}</div>;
            })
          ) : (
            <p className="col-span-full text-center text-brand-muted">
              {EMPTY_TEXT[locale]}
            </p>
          )}
        </div>
      )}
    </SectionWrapper>
  );
}
