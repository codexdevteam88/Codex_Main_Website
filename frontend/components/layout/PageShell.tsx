"use client";

/**
 * Shared page shell with header, footer, and main content area for sub-pages.
 */

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { BackToTop } from "@/components/ui/BackToTop";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { useLanguage } from "@/lib/i18n";
import type { NavSection, SiteSettings } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useEffect, type ReactNode } from "react";

interface PageShellProps {
  children: ReactNode;
  settings: SiteSettings | null;
  sections: NavSection[] | null;
  showBlogLink?: boolean;
  className?: string;
}

export function PageShell({
  children,
  settings,
  sections,
  showBlogLink = false,
  className,
}: PageShellProps) {
  const { locale, direction } = useLanguage();

  useEffect(() => {
    document.body.className = cn(
      locale === "ar" ? "font-arabic" : "font-sans",
      "antialiased",
    );
  }, [locale]);

  return (
    <div dir={direction} className="min-h-screen bg-brand-cream dark:bg-brand-deep-navy">
      <Header settings={settings} sections={sections} showBlogLink={showBlogLink} />
      <main className={cn("pt-24 pb-16", className)}>{children}</main>
      <Footer settings={settings} sections={sections} />
      <WhatsAppFloat settings={settings} />
      <BackToTop />
    </div>
  );
}
