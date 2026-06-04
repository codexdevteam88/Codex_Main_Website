"use client";

/**
 * Legal page client view with bilingual HTML content rendering.
 */

import { PageShell } from "@/components/layout/PageShell";
import { useLanguage } from "@/lib/i18n";
import type { LegalPage, NavSection, SiteSettings } from "@/lib/types";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface LegalPageClientProps {
  page: LegalPage;
  settings: SiteSettings | null;
  sections: NavSection[] | null;
}

export function LegalPageClient({ page, settings, sections }: LegalPageClientProps) {
  const { t, locale } = useLanguage();

  return (
    <PageShell settings={settings} sections={sections}>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className={cn(
            "mb-8 inline-flex items-center gap-2 text-sm font-medium text-brand-teal transition-colors hover:text-brand-dark-navy dark:hover:text-brand-white",
            locale === "ar" && "font-arabic",
          )}
        >
          <ArrowLeft className={cn("h-4 w-4", locale === "ar" && "rotate-180")} />
          {locale === "ar" ? "العودة للرئيسية" : "Back to Home"}
        </Link>

        <article>
          <h1
            className={cn(
              "mb-8 text-3xl font-bold text-brand-deep-navy dark:text-brand-white sm:text-4xl",
              locale === "ar" && "font-arabic",
            )}
          >
            {t(page.title)}
          </h1>

          <div
            className={cn(
              "cms-content max-w-none text-brand-muted dark:text-brand-white/80",
              locale === "ar" && "font-arabic text-right",
            )}
            dangerouslySetInnerHTML={{ __html: t(page.content) }}
          />
        </article>
      </div>
    </PageShell>
  );
}
