"use client";

/**
 * Hero section with gradient background, reduced motion on mobile.
 */

import { Button } from "@/components/ui/Button";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { HeroContent } from "@/lib/types";
import { cn, LOADING_TEXT, scrollToSection } from "@/lib/utils";
import { trackLeadEvent } from "@/lib/analytics/events";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface HeroSectionProps {
  content: HeroContent | null;
}

export function HeroSection({ content }: HeroSectionProps) {
  const { t, locale, direction } = useLanguage();
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 768px)");
    const update = () => setIsMobile(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  const reduceAnimations = prefersReducedMotion || isMobile;

  const badge = content ? t(content.badge) : LOADING_TEXT[locale];
  const title = content ? t(content.title) : LOADING_TEXT[locale];
  const subtitle = content ? t(content.subtitle) : "";
  const description = content ? t(content.description) : "";
  const ctaPrimary = content ? t(content.cta_primary) : LOADING_TEXT[locale];
  const ctaSecondary = content ? t(content.cta_secondary) : "";
  const imageUrl = resolveImageUrl(content?.image_url);

  const textMotion = reduceAnimations
    ? { initial: false, animate: { opacity: 1, x: 0 } }
    : {
        initial: { opacity: 0, x: locale === "ar" ? 40 : -40 },
        animate: { opacity: 1, x: 0 },
        transition: { duration: 0.7 },
      };

  const imageMotion = reduceAnimations
    ? { initial: false, animate: { opacity: 1, scale: 1 } }
    : {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        transition: { duration: 0.7, delay: 0.2 },
      };

  const handlePrimaryClick = () => {
    trackLeadEvent("generate_lead", { lead_source: "hero_cta" });
    if (content?.cta_primary_url.startsWith("#")) {
      scrollToSection(content.cta_primary_url.replace("#", ""));
    } else if (content?.cta_primary_url) {
      window.open(content.cta_primary_url, "_blank");
    } else {
      scrollToSection("contact");
    }
  };

  const handleSecondaryClick = () => {
    if (content?.cta_secondary_url.startsWith("#")) {
      scrollToSection(content.cta_secondary_url.replace("#", ""));
    } else if (content?.cta_secondary_url) {
      window.open(content.cta_secondary_url, "_blank");
    }
  };

  return (
    <section
      id="hero"
      dir={direction}
      className={cn(
        "relative min-h-screen scroll-mt-0 overflow-hidden pt-24",
        "bg-hero-light dark:bg-hero-dark",
      )}
    >
      <div className="absolute inset-0 grid-pattern opacity-60" />
      {!isMobile && (
        <>
          <div className="code-motif absolute start-8 top-32 hidden text-xs leading-relaxed lg:block">
            <pre>{`const build = async () => {
  const solution = await codex.create();
  return solution.deploy();
};`}</pre>
          </div>
          <div className="code-motif absolute bottom-32 end-8 hidden text-xs lg:block">
            <pre>{`<CodexTeam
  innovation={true}
  quality="premium"
/>`}</pre>
          </div>
        </>
      )}

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 px-4 py-16 sm:px-6 lg:flex-row lg:gap-16 lg:px-8 lg:py-24">
        <motion.div
          {...textMotion}
          className="flex-1 text-center lg:text-start"
        >
          {content && (
            <span className="section-badge mb-6 inline-flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5" />
              {badge}
            </span>
          )}

          <h1
            className={cn(
              "mb-6 text-4xl font-bold leading-tight tracking-tight text-brand-deep-navy sm:text-5xl lg:text-6xl dark:text-brand-white",
              locale === "ar" && "font-arabic",
            )}
          >
            {title}
          </h1>

          {subtitle && (
            <p
              className={cn(
                "mb-4 text-xl font-medium text-brand-teal sm:text-2xl",
                locale === "ar" && "font-arabic",
              )}
            >
              {subtitle}
            </p>
          )}

          {description && (
            <p
              className={cn(
                "mb-8 max-w-xl text-lg text-brand-muted dark:text-brand-white/70",
                locale === "ar" && "font-arabic",
                "mx-auto lg:mx-0",
              )}
            >
              {description}
            </p>
          )}

          {content && (
            <div className="flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              {ctaPrimary && (
                <Button size="lg" onClick={handlePrimaryClick}>
                  {ctaPrimary}
                  <ArrowRight className={cn("h-5 w-5", locale === "ar" && "rotate-180")} />
                </Button>
              )}
              {ctaSecondary && (
                <Button variant="outline" size="lg" onClick={handleSecondaryClick}>
                  {ctaSecondary}
                </Button>
              )}
            </div>
          )}

          {content && content.stats.length > 0 && (
            <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {content.stats.map((stat) => (
                <div key={stat.id} className="text-center lg:text-start">
                  <p className="text-2xl font-bold text-brand-teal sm:text-3xl">
                    {stat.value}
                  </p>
                  <p
                    className={cn(
                      "text-sm text-brand-muted dark:text-brand-white/60",
                      locale === "ar" && "font-arabic",
                    )}
                  >
                    {t(stat.label)}
                  </p>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        <motion.div {...imageMotion} className="relative flex-1">
          {imageUrl ? (
            <div className="relative mx-auto aspect-square max-w-lg overflow-hidden rounded-3xl shadow-2xl shadow-brand-teal/20">
              <Image
                src={imageUrl}
                alt={title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 rounded-3xl ring-1 ring-brand-teal/20" />
            </div>
          ) : (
            <div className="mx-auto flex aspect-square max-w-lg items-center justify-center rounded-3xl bg-brand-teal/10">
              <div
                className={cn(
                  "h-32 w-32 rounded-full bg-brand-teal/20",
                  !reduceAnimations && "animate-pulse",
                )}
              />
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
