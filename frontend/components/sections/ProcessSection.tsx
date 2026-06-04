"use client";

/**
 * Process section displaying workflow steps from API.
 */

import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { useLanguage } from "@/lib/i18n";
import type { ProcessContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT } from "@/lib/utils";
import * as LucideIcons from "lucide-react";

interface ProcessSectionProps {
  content: ProcessContent | null;
}

function DynamicIcon({ name, className }: { name?: string | null; className?: string }) {
  if (!name) return null;
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ className?: string }>
  >;
  const Icon = icons[name] ?? LucideIcons.CheckCircle;
  return <Icon className={className} />;
}

export function ProcessSection({ content }: ProcessSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;

  return (
    <SectionWrapper id="process" background="alt">
      <SectionHeader
        loading={loading}
        badge={content ? t(content.badge) : undefined}
        title={content ? t(content.title) : LOADING_TEXT[locale]}
        subtitle={content ? t(content.subtitle) : undefined}
        description={content ? t(content.description) : undefined}
      />

      {!loading && (
        <div className="relative">
          {content.steps.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {content.steps
                .sort((a, b) => a.step_number - b.step_number)
                .map((step, index) => (
                  <div key={step.id} className="relative text-center">
                    {index < content.steps.length - 1 && (
                      <div className="absolute start-1/2 top-8 hidden h-0.5 w-full bg-brand-teal/20 lg:block" />
                    )}
                    <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-teal text-xl font-bold text-brand-white shadow-lg shadow-brand-teal/30">
                      {step.step_number}
                    </div>
                    <DynamicIcon
                      name={step.icon}
                      className="mx-auto mb-3 h-6 w-6 text-brand-teal"
                    />
                    <h3
                      className={cn(
                        "mb-2 text-lg font-semibold text-brand-deep-navy dark:text-brand-white",
                        locale === "ar" && "font-arabic",
                      )}
                    >
                      {t(step.title)}
                    </h3>
                    <p
                      className={cn(
                        "text-sm text-brand-muted dark:text-brand-white/60",
                        locale === "ar" && "font-arabic",
                      )}
                    >
                      {t(step.description)}
                    </p>
                  </div>
                ))}
            </div>
          ) : (
            <p className="text-center text-brand-muted">{EMPTY_TEXT[locale]}</p>
          )}
        </div>
      )}
    </SectionWrapper>
  );
}
