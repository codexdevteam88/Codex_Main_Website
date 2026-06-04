"use client";

/**
 * Why Choose Us section with benefit cards and optional image.
 */

import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { WhyChooseUsContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT } from "@/lib/utils";
import * as LucideIcons from "lucide-react";
import Image from "next/image";

interface WhyChooseUsSectionProps {
  content: WhyChooseUsContent | null;
}

function DynamicIcon({ name, className }: { name?: string | null; className?: string }) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const Icon = icons[name] ?? LucideIcons.Award;
  return <Icon className={className} />;
}

export function WhyChooseUsSection({ content }: WhyChooseUsSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;
  const imageUrl = resolveImageUrl(content?.image_url);

  return (
    <SectionWrapper id="why-choose-us">
      <SectionHeader
        loading={loading}
        badge={content ? t(content.badge) : undefined}
        title={content ? t(content.title) : LOADING_TEXT[locale]}
        subtitle={content ? t(content.subtitle) : undefined}
        description={content ? t(content.description) : undefined}
      />

      {!loading && (
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="grid gap-4 sm:grid-cols-2">
            {content.items.length > 0 ? (
              content.items.map((item) => (
                <Card key={item.id} hover>
                  <DynamicIcon
                    name={item.icon}
                    className="mb-3 h-8 w-8 text-brand-teal"
                  />
                  <CardTitle className={locale === "ar" ? "font-arabic" : ""}>
                    {t(item.title)}
                  </CardTitle>
                  <CardDescription className={locale === "ar" ? "font-arabic" : ""}>
                    {t(item.description)}
                  </CardDescription>
                </Card>
              ))
            ) : (
              <p className="col-span-2 text-center text-brand-muted">
                {EMPTY_TEXT[locale]}
              </p>
            )}
          </div>

          {imageUrl && (
            <div className="relative aspect-square overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={imageUrl}
                alt={t(content.title)}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          )}
        </div>
      )}
    </SectionWrapper>
  );
}
