"use client";

/**
 * Technologies section displaying tech stack from API.
 */

import { Card } from "@/components/ui/Card";
import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { TechnologiesContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT } from "@/lib/utils";
import * as LucideIcons from "lucide-react";
import Image from "next/image";

interface TechnologiesSectionProps {
  content: TechnologiesContent | null;
}

function DynamicIcon({ name, className }: { name?: string | null; className?: string }) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const Icon = icons[name] ?? LucideIcons.Code2;
  return <Icon className={className} />;
}

export function TechnologiesSection({ content }: TechnologiesSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;

  return (
    <SectionWrapper id="technologies" background="alt">
      <SectionHeader
        loading={loading}
        badge={content ? t(content.badge) : undefined}
        title={content ? t(content.title) : LOADING_TEXT[locale]}
        subtitle={content ? t(content.subtitle) : undefined}
        description={content ? t(content.description) : undefined}
      />

      {!loading && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {content.items.length > 0 ? (
            content.items.map((tech) => {
              const logoUrl = resolveImageUrl(tech.logo_url);
              return (
                <Card
                  key={tech.id}
                  hover
                  padding="sm"
                  className="flex flex-col items-center justify-center text-center"
                >
                  {logoUrl ? (
                    <Image
                      src={logoUrl}
                      alt={t(tech.name)}
                      width={48}
                      height={48}
                      className="mb-2 h-12 w-12 object-contain"
                    />
                  ) : (
                    <DynamicIcon
                      name={tech.icon}
                      className="mb-2 h-10 w-10 text-brand-teal"
                    />
                  )}
                  <p className={cn("text-sm font-semibold text-brand-deep-navy dark:text-brand-white", locale === "ar" && "font-arabic")}>
                    {t(tech.name)}
                  </p>
                  <p
                    className={cn(
                      "text-xs text-brand-muted dark:text-brand-white/50",
                      locale === "ar" && "font-arabic",
                    )}
                  >
                    {t(tech.category)}
                  </p>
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
