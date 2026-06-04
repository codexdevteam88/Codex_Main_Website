"use client";

/**
 * Sticky site header with dynamic navigation from sections API.
 */

import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { NavSection, SiteSettings } from "@/lib/types";
import { cn, formatWhatsAppUrl, scrollToSection, slugToSectionId } from "@/lib/utils";
import { Menu, MessageCircle, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

interface HeaderProps {
  settings: SiteSettings | null;
  sections: NavSection[] | null;
  showBlogLink?: boolean;
}

export function Header({ settings, sections, showBlogLink = false }: HeaderProps) {
  const { t, locale, direction } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const visibleSections = (sections ?? [])
    .filter((s) => s.is_visible)
    .sort((a, b) => a.order - b.order);

  const siteName = settings ? t(settings.site_name, "Site") : "Site";
  const logoUrl = resolveImageUrl(settings?.logo_url);
  const logoDarkUrl = resolveImageUrl(settings?.logo_dark_url) ?? logoUrl;
  const whatsappPhone = settings?.whatsapp_number ?? "96550671419";
  const whatsappMessage = settings?.whatsapp_message
    ? t(settings.whatsapp_message)
    : "";
  const whatsappHref = formatWhatsAppUrl(whatsappPhone, whatsappMessage);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const handleNavClick = (slug: string) => {
    setMobileOpen(false);
    scrollToSection(slugToSectionId(slug));
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-brand-teal/10 bg-white/90 shadow-sm backdrop-blur-md dark:border-brand-teal/20 dark:bg-brand-deep-navy/90"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("hero");
          }}
          className="flex items-center gap-3"
        >
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={siteName}
              width={140}
              height={40}
              className="h-10 w-auto dark:hidden"
              priority
            />
          ) : (
            <span className="text-xl font-bold text-brand-dark-navy dark:text-brand-white">
              {siteName}
            </span>
          )}
          {logoDarkUrl && (
            <Image
              src={logoDarkUrl}
              alt={siteName}
              width={140}
              height={40}
              className="hidden h-10 w-auto dark:block"
              priority
            />
          )}
        </Link>

        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label="Main navigation"
        >
          {visibleSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => handleNavClick(section.slug)}
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium text-brand-dark-navy transition-colors hover:text-brand-teal",
                "dark:text-brand-white/80 dark:hover:text-brand-teal",
                locale === "ar" && "font-arabic",
              )}
            >
              {t(section.label)}
            </button>
          ))}
          {showBlogLink && (
            <Link
              href="/blog"
              className={cn(
                "rounded-lg px-3 py-2 text-sm font-medium text-brand-dark-navy transition-colors hover:text-brand-teal",
                "dark:text-brand-white/80 dark:hover:text-brand-teal",
                locale === "ar" && "font-arabic",
              )}
            >
              {locale === "ar" ? "المدونة" : "Blog"}
            </Link>
          )}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageSwitcher className="hidden sm:flex" />
          <ThemeToggle />
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-xl bg-[#25D366] px-3 py-2 text-sm font-semibold text-white transition-transform hover:scale-105 sm:flex"
            aria-label="WhatsApp"
          >
            <MessageCircle className="h-4 w-4" />
            <span className="hidden md:inline">WhatsApp</span>
          </a>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-brand-teal/20 lg:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          className="fixed inset-0 top-[72px] z-40 bg-brand-deep-navy/50 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden
        />
      )}

      <div
        className={cn(
          "fixed inset-x-0 top-[72px] z-50 border-b border-brand-teal/10 bg-white dark:bg-brand-deep-navy lg:hidden",
          "transition-transform duration-300",
          mobileOpen ? "translate-y-0" : "-translate-y-full pointer-events-none opacity-0",
        )}
        dir={direction}
      >
        <nav className="flex flex-col gap-1 px-4 py-4" aria-label="Mobile navigation">
          <LanguageSwitcher className="mb-3 sm:hidden" />
          {visibleSections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => handleNavClick(section.slug)}
              className={cn(
                "rounded-xl px-4 py-3 text-start text-base font-medium text-brand-dark-navy hover:bg-brand-teal/10",
                "dark:text-brand-white dark:hover:bg-brand-teal/20",
                locale === "ar" && "font-arabic",
              )}
            >
              {t(section.label)}
            </button>
          ))}
          {showBlogLink && (
            <Link
              href="/blog"
              onClick={() => setMobileOpen(false)}
              className={cn(
                "rounded-xl px-4 py-3 text-start text-base font-medium text-brand-dark-navy hover:bg-brand-teal/10",
                "dark:text-brand-white dark:hover:bg-brand-teal/20",
                locale === "ar" && "font-arabic",
              )}
            >
              {locale === "ar" ? "المدونة" : "Blog"}
            </Link>
          )}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3 font-semibold text-white"
          >
            <MessageCircle className="h-5 w-5" />
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
