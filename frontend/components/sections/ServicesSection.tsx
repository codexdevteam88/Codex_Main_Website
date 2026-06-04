"use client";

/**
 * Services section with card grid from API and links to SEO landing pages.
 */

import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { ServicesContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT } from "@/lib/utils";
import * as LucideIcons from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface ServicesSectionProps {
  content: ServicesContent | null;
}

function DynamicIcon({ name, className }: { name?: string | null; className?: string }) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const Icon = icons[name] ?? LucideIcons.Briefcase;
  return <Icon className={className} />;
}

export function ServicesSection({ content }: ServicesSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;

  return (
    <SectionWrapper id="services">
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
            content.items.map((service) => {
              const imageUrl = resolveImageUrl(service.image_url);
              const cardInner = (
                <>
                  {imageUrl ? (
                    <div className="relative mb-4 h-40 overflow-hidden rounded-xl">
                      <Image
                        src={imageUrl}
                        alt={t(service.title)}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <DynamicIcon
                      name={service.icon}
                      className="mb-4 h-10 w-10 text-brand-teal"
                    />
                  )}
                  <CardTitle className={cn("mb-2 text-xl", locale === "ar" && "font-arabic")}>
                    {t(service.title)}
                  </CardTitle>
                  <CardDescription className={cn("mb-4", locale === "ar" && "font-arabic")}>
                    {t(service.description)}
                  </CardDescription>
                  {service.features.length > 0 && (
                    <ul className="space-y-1">
                      {service.features.map((feature, idx) => (
                        <li
                          key={idx}
                          className={cn(
                            "flex items-center gap-2 text-sm text-brand-muted dark:text-brand-white/60",
                            locale === "ar" && "font-arabic",
                          )}
                        >
                          <span className="h-1.5 w-1.5 rounded-full bg-brand-teal" />
                          {t(feature)}
                        </li>
                      ))}
                    </ul>
                  )}
                  {service.slug ? (
                    <span
                      className={cn(
                        "mt-4 inline-block text-sm font-medium text-brand-teal",
                        locale === "ar" && "font-arabic",
                      )}
                    >
                      {locale === "ar" ? "اعرف المزيد ←" : "Learn more →"}
                    </span>
                  ) : null}
                </>
              );

              return service.slug ? (
                <Link key={service.id} href={`/services/${service.slug}`} className="block">
                  <Card hover padding="lg" className="h-full transition-transform hover:-translate-y-1">
                    {cardInner}
                  </Card>
                </Link>
              ) : (
                <Card key={service.id} hover padding="lg">
                  {cardInner}
                </Card>
              );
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
