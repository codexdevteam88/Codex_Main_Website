"use client";

/**
 * Industries section showing sectors served.
 */

import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { IndustriesContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT } from "@/lib/utils";
import * as LucideIcons from "lucide-react";
import Image from "next/image";

interface IndustriesSectionProps {
  content: IndustriesContent | null;
}

function DynamicIcon({ name, className }: { name?: string | null; className?: string }) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const Icon = icons[name] ?? LucideIcons.Building2;
  return <Icon className={className} />;
}

export function IndustriesSection({ content }: IndustriesSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;

  return (
    <SectionWrapper id="industries">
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
            content.items.map((industry) => {
              const imageUrl = resolveImageUrl(industry.image_url);
              return (
                <Card key={industry.id} hover className="overflow-hidden p-0">
                  {imageUrl && (
                    <div className="relative h-44">
                      <Image
                        src={imageUrl}
                        alt={t(industry.title)}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-deep-navy/80 to-transparent" />
                    </div>
                  )}
                  <div className="p-6">
                    {!imageUrl && (
                      <DynamicIcon
                        name={industry.icon}
                        className="mb-3 h-8 w-8 text-brand-teal"
                      />
                    )}
                    <CardTitle className={locale === "ar" ? "font-arabic" : ""}>
                      {t(industry.title)}
                    </CardTitle>
                    <CardDescription className={locale === "ar" ? "font-arabic" : ""}>
                      {t(industry.description)}
                    </CardDescription>
                  </div>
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
