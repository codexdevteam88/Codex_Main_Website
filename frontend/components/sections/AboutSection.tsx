"use client";

/**
 * About section displaying company overview and feature highlights.
 */

import { Card, CardDescription, CardTitle } from "@/components/ui/Card";
import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { AboutContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT } from "@/lib/utils";
import * as LucideIcons from "lucide-react";
import Image from "next/image";

interface AboutSectionProps {
  content: AboutContent | null;
}

function DynamicIcon({ name, className }: { name?: string | null; className?: string }) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const Icon = icons[name] ?? LucideIcons.Circle;
  return <Icon className={className} />;
}

export function AboutSection({ content }: AboutSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;
  const imageUrl = resolveImageUrl(content?.image_url);

  return (
    <SectionWrapper id="about" background="alt">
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
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src={imageUrl}
                alt={t(content.title)}
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          )}

          <div className={cn("grid gap-4 sm:grid-cols-2", !imageUrl && "lg:col-span-2")}>
            {content.mission && (content.mission.en || content.mission.ar) && (
              <Card hover className="sm:col-span-2">
                <CardTitle className={locale === "ar" ? "font-arabic" : ""}>
                  {locale === "ar" ? "مهمتنا" : "Our Mission"}
                </CardTitle>
                <CardDescription className={locale === "ar" ? "font-arabic" : ""}>
                  {t(content.mission)}
                </CardDescription>
              </Card>
            )}
            {content.vision && (content.vision.en || content.vision.ar) && (
              <Card hover className="sm:col-span-2">
                <CardTitle className={locale === "ar" ? "font-arabic" : ""}>
                  {locale === "ar" ? "رؤيتنا" : "Our Vision"}
                </CardTitle>
                <CardDescription className={locale === "ar" ? "font-arabic" : ""}>
                  {t(content.vision)}
                </CardDescription>
              </Card>
            )}
            {content.features.length > 0 ? (
              content.features.map((feature) => (
                <Card key={feature.id} hover>
                  <DynamicIcon
                    name={feature.icon}
                    className="mb-3 h-8 w-8 text-brand-teal"
                  />
                  <CardTitle className={locale === "ar" ? "font-arabic" : ""}>
                    {t(feature.title)}
                  </CardTitle>
                  <CardDescription className={locale === "ar" ? "font-arabic" : ""}>
                    {t(feature.description)}
                  </CardDescription>
                </Card>
              ))
            ) : (
              <p className="col-span-2 text-center text-brand-muted">
                {EMPTY_TEXT[locale]}
              </p>
            )}
          </div>
        </div>
      )}

      {!loading && content.cta_text && content.cta_url && (
        <div className="mt-10 text-center">
          <Button
            onClick={() => {
              if (content.cta_url.startsWith("#")) {
                document.getElementById(content.cta_url.replace("#", ""))?.scrollIntoView({ behavior: "smooth" });
              } else {
                window.open(content.cta_url, "_blank");
              }
            }}
          >
            {t(content.cta_text)}
          </Button>
        </div>
      )}
    </SectionWrapper>
  );
}
