"use client";

/**
 * Individual service SEO landing page with CTA to contact.
 */

import { PageShell } from "@/components/layout/PageShell";
import { Button } from "@/components/ui/Button";
import { trackLeadEvent } from "@/lib/analytics/events";
import { useLanguage } from "@/lib/i18n";
import type { NavSection, ServiceDetail, SiteSettings } from "@/lib/types";
import { cn, resolveImageUrl, scrollToSection } from "@/lib/utils";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import * as LucideIcons from "lucide-react";

interface ServicePageClientProps {
  service: ServiceDetail;
  settings: SiteSettings | null;
  sections: NavSection[] | null;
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

export function ServicePageClient({
  service,
  settings,
  sections,
}: ServicePageClientProps) {
  const { t, locale } = useLanguage();
  const imageUrl = resolveImageUrl(service.image_url);

  const handleQuoteClick = () => {
    trackLeadEvent("generate_lead", {
      lead_source: "service_page",
      service_slug: service.slug,
    });
    window.location.href = "/#contact";
  };

  return (
    <PageShell settings={settings} sections={sections}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/#services"
          className={cn(
            "mb-8 inline-flex items-center gap-2 text-sm font-medium text-brand-teal transition-colors hover:text-brand-dark-navy dark:hover:text-brand-white",
            locale === "ar" && "font-arabic",
          )}
        >
          <ArrowLeft className={cn("h-4 w-4", locale === "ar" && "rotate-180")} />
          {locale === "ar" ? "العودة للخدمات" : "Back to Services"}
        </Link>

        <header className="mb-10">
          <div className="mb-4 flex items-center gap-3">
            {!imageUrl && (
              <DynamicIcon name={service.icon} className="h-10 w-10 text-brand-teal" />
            )}
            <span
              className={cn(
                "rounded-full bg-brand-teal/10 px-4 py-1 text-sm font-medium text-brand-teal",
                locale === "ar" && "font-arabic",
              )}
            >
              {locale === "ar" ? "خدمة Codex" : "Codex Service"}
            </span>
          </div>

          <h1
            className={cn(
              "mb-4 text-3xl font-bold text-brand-deep-navy dark:text-brand-white sm:text-4xl lg:text-5xl",
              locale === "ar" && "font-arabic",
            )}
          >
            {t(service.title)}
          </h1>

          <p
            className={cn(
              "text-lg text-brand-muted dark:text-brand-white/70",
              locale === "ar" && "font-arabic",
            )}
          >
            {t(service.short_description)}
          </p>
        </header>

        {imageUrl ? (
          <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-2xl">
            <Image
              src={imageUrl}
              alt={t(service.title)}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 896px"
              priority
            />
          </div>
        ) : null}

        <div
          className={cn("cms-content prose prose-lg dark:prose-invert max-w-none", locale === "ar" && "font-arabic")}
          dangerouslySetInnerHTML={{ __html: t(service.full_description) }}
        />

        <div
          className={cn(
            "mt-12 rounded-2xl border border-brand-teal/20 bg-brand-teal/5 p-8 text-center dark:border-brand-teal/30",
            locale === "ar" && "font-arabic",
          )}
        >
          <h2 className="mb-3 text-2xl font-bold text-brand-deep-navy dark:text-brand-white">
            {locale === "ar" ? "احصل على عرض سعر مجاني" : "Get a Free Quote"}
          </h2>
          <p className="mb-6 text-brand-muted dark:text-brand-white/70">
            {locale === "ar"
              ? "تواصل مع فريق كودكس لمناقشة مشروعك — نرد خلال 24 ساعة."
              : "Talk to Codex Development Team about your project — we respond within 24 hours."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" onClick={handleQuoteClick}>
              {locale === "ar" ? "اطلب استشارة مجانية" : "Request Free Consultation"}
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                window.location.href = "/#contact";
              }}
            >
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap justify-center gap-4 text-sm text-brand-muted dark:text-brand-white/60">
            {[
              locale === "ar" ? "فريق ثنائي اللغة" : "Bilingual team",
              locale === "ar" ? "دعم ما بعد الإطلاق" : "Post-launch support",
              locale === "ar" ? "خدمة مصر والخليج" : "Egypt & GCC delivery",
            ].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-brand-teal" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </PageShell>
  );
}
