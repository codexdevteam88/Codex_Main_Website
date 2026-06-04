"use client";

/**
 * Trust signals bar for homepage conversion (projects, services, technologies).
 */

import { useLanguage } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Award, Globe2, Layers, Users } from "lucide-react";

interface TrustSignalsProps {
  serviceCount?: number;
  technologyCount?: number;
  projectCount?: number;
  clientCount?: number;
}

export function TrustSignals({
  serviceCount = 35,
  technologyCount = 25,
  projectCount = 4,
  clientCount = 6,
}: TrustSignalsProps) {
  const { locale } = useLanguage();

  const items = [
    {
      icon: Layers,
      value: `${serviceCount}+`,
      label: locale === "ar" ? "خدمة" : "Services",
    },
    {
      icon: Globe2,
      value: `${technologyCount}+`,
      label: locale === "ar" ? "تقنية" : "Technologies",
    },
    {
      icon: Award,
      value: `${projectCount}+`,
      label: locale === "ar" ? "مشاريع" : "Projects",
    },
    {
      icon: Users,
      value: `${clientCount}+`,
      label: locale === "ar" ? "عملاء" : "Clients",
    },
  ];

  return (
    <section
      aria-label={locale === "ar" ? "إحصائيات الثقة" : "Trust statistics"}
      className="border-y border-brand-teal/10 bg-brand-cream/50 py-8 dark:border-brand-white/10 dark:bg-brand-deep-navy/50"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 sm:grid-cols-4 sm:px-6 lg:px-8">
        {items.map(({ icon: Icon, value, label }) => (
          <div key={label} className="text-center">
            <Icon className="mx-auto mb-2 h-6 w-6 text-brand-teal" aria-hidden />
            <p className="text-2xl font-bold text-brand-deep-navy dark:text-brand-white">{value}</p>
            <p
              className={cn(
                "text-sm text-brand-muted dark:text-brand-white/60",
                locale === "ar" && "font-arabic",
              )}
            >
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
