"use client";

/**
 * FAQ section with animated accordion from API data.
 */

import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { useLanguage } from "@/lib/i18n";
import type { FaqContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

interface FAQSectionProps {
  content: FaqContent | null;
}

export function FAQSection({ content }: FAQSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;
  const [openId, setOpenId] = useState<string | number | null>(null);

  const sortedItems = content
    ? [...content.items].sort((a, b) => a.order - b.order)
    : [];

  const toggle = (id: string | number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <SectionWrapper id="faq">
      <SectionHeader
        loading={loading}
        badge={content ? t(content.badge) : undefined}
        title={content ? t(content.title) : LOADING_TEXT[locale]}
        subtitle={content ? t(content.subtitle) : undefined}
        description={content ? t(content.description) : undefined}
      />

      {!loading && (
        <div className="mx-auto max-w-3xl space-y-3">
          {sortedItems.length > 0 ? (
            sortedItems.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-brand-teal/10 bg-white/70 dark:border-brand-teal/20 dark:bg-brand-dark-navy/50"
                >
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    className={cn(
                      "flex w-full items-center justify-between gap-4 px-6 py-4 text-start",
                      "font-semibold text-brand-deep-navy transition-colors hover:text-brand-teal",
                      "dark:text-brand-white dark:hover:text-brand-teal",
                      locale === "ar" && "font-arabic",
                    )}
                    aria-expanded={isOpen}
                  >
                    <span>{t(item.question)}</span>
                    <ChevronDown
                      className={cn(
                        "h-5 w-5 shrink-0 text-brand-teal transition-transform duration-300",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div
                          className={cn(
                            "border-t border-brand-teal/10 px-6 py-4 text-brand-muted dark:border-brand-teal/20 dark:text-brand-white/70",
                            locale === "ar" && "font-arabic",
                          )}
                        >
                          {t(item.answer)}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <p className="text-center text-brand-muted">{EMPTY_TEXT[locale]}</p>
          )}
        </div>
      )}
    </SectionWrapper>
  );
}
