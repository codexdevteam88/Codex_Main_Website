"use client";

/**
 * Digital Marketing section with features and CTA from API.
 */

import { Button } from "@/components/ui/Button";
import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { DigitalMarketingContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT, scrollToSection } from "@/lib/utils";
import * as LucideIcons from "lucide-react";
import Image from "next/image";

interface DigitalMarketingSectionProps {
  content: DigitalMarketingContent | null;
}

function DynamicIcon({ name, className }: { name?: string | null; className?: string }) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const Icon = icons[name] ?? LucideIcons.Megaphone;
  return <Icon className={className} />;
}

export function DigitalMarketingSection({ content }: DigitalMarketingSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;
  const imageUrl = resolveImageUrl(content?.image_url);

  return (
    <SectionWrapper id="digital-marketing" background="alt">
      <SectionHeader
        loading={loading}
        badge={content ? t(content.badge) : undefined}
        title={content ? t(content.title) : LOADING_TEXT[locale]}
        subtitle={content ? t(content.subtitle) : undefined}
        description={content ? t(content.description) : undefined}
      />

      {!loading && (
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {imageUrl && (
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg lg:order-2">
              <Image
                src={imageUrl}
                alt={t(content.title)}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          )}

          <div className={cn("space-y-4", imageUrl && "lg:order-1")}>
            {content.features.length > 0 ? (
              content.features.map((feature) => (
                <Card key={feature.id} hover className="flex gap-4">
                  <DynamicIcon
                    name={feature.icon}
                    className="mt-1 h-6 w-6 shrink-0 text-brand-teal"
                  />
                  <div>
                    <CardTitle className={locale === "ar" ? "font-arabic" : ""}>
                      {t(feature.title)}
                    </CardTitle>
                    <CardDescription className={locale === "ar" ? "font-arabic" : ""}>
                      {t(feature.description)}
                    </CardDescription>
                  </div>
                </Card>
              ))
            ) : (
              <p className="text-brand-muted">{EMPTY_TEXT[locale]}</p>
            )}

            {content.cta_text && content.cta_url && (
              <Button
                className="mt-6"
                onClick={() => {
                  if (content.cta_url.startsWith("#")) {
                    scrollToSection(content.cta_url.replace("#", ""));
                  } else {
                    window.open(content.cta_url, "_blank");
                  }
                }}
              >
                {t(content.cta_text)}
              </Button>
            )}
          </div>
        </div>
      )}
    </SectionWrapper>
  );
}
