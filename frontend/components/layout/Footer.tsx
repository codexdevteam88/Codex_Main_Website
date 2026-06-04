"use client";

/**
 * Site footer with dynamic content from settings API.
 */

import { useLanguage } from "@/lib/i18n";
import type { NavSection, SiteSettings } from "@/lib/types";
import { cn, scrollToSection, slugToSectionId } from "@/lib/utils";
import {
  Facebook,
  Globe,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Twitter,
} from "lucide-react";
import Link from "next/link";

interface FooterProps {
  settings: SiteSettings | null;
  sections: NavSection[] | null;
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  facebook: Facebook,
  instagram: Instagram,
  linkedin: Linkedin,
  twitter: Twitter,
};

export function Footer({ settings, sections }: FooterProps) {
  const { t, locale } = useLanguage();
  const year = new Date().getFullYear();

  const visibleSections = (sections ?? [])
    .filter((s) => s.is_visible)
    .sort((a, b) => a.order - b.order);

  const hasBlogSection = visibleSections.some(
    (section) => section.slug === "blog" || section.slug === "posts",
  );

  const siteName = settings ? t(settings.site_name, "Site") : "Site";
  const copyright = settings
    ? t(settings.copyright, `© ${year}`)
    : `© ${year}`;
  const footerText = settings ? t(settings.footer_text) : "";
  const address = settings ? t(settings.address) : "";

  return (
    <footer className="border-t border-brand-teal/10 bg-brand-dark-navy text-brand-white dark:border-brand-teal/20">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <h3 className="mb-4 text-xl font-bold text-brand-teal">{siteName}</h3>
            {settings?.tagline && (settings.tagline.en || settings.tagline.ar) && (
              <p className={cn("mb-2 text-sm font-medium text-brand-white/80", locale === "ar" && "font-arabic")}>
                {t(settings.tagline)}
              </p>
            )}
            {footerText && (
              <p className={cn("mb-4 max-w-md text-brand-white/70", locale === "ar" && "font-arabic")}>
                {footerText}
              </p>
            )}
            <div className="space-y-2 text-sm text-brand-white/70">
              {settings?.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="flex items-center gap-2 hover:text-brand-teal"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {settings.email}
                </a>
              )}
              {settings?.phone && (
                <a
                  href={`tel:${settings.phone}`}
                  className="flex items-center gap-2 hover:text-brand-teal"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {settings.phone}
                </a>
              )}
              {address && (
                <p className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                  <span className={locale === "ar" ? "font-arabic" : ""}>{address}</span>
                </p>
              )}
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-brand-teal">
              {locale === "ar" ? "روابط سريعة" : "Quick Links"}
            </h4>
            <ul className="space-y-2">
              {visibleSections.map((section) => (
                <li key={section.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(slugToSectionId(section.slug))}
                    className={cn(
                      "text-sm text-brand-white/70 transition-colors hover:text-brand-teal",
                      locale === "ar" && "font-arabic",
                    )}
                  >
                    {t(section.label)}
                  </button>
                </li>
              ))}
            </ul>
            <ul className="mt-4 space-y-2 border-t border-brand-white/10 pt-4">
              <li>
                <Link
                  href="/legal/privacy"
                  className={cn(
                    "text-sm text-brand-white/70 transition-colors hover:text-brand-teal",
                    locale === "ar" && "font-arabic",
                  )}
                >
                  {locale === "ar" ? "سياسة الخصوصية" : "Privacy Policy"}
                </Link>
              </li>
              <li>
                <Link
                  href="/legal/terms"
                  className={cn(
                    "text-sm text-brand-white/70 transition-colors hover:text-brand-teal",
                    locale === "ar" && "font-arabic",
                  )}
                >
                  {locale === "ar" ? "الشروط والأحكام" : "Terms of Service"}
                </Link>
              </li>
              {hasBlogSection && (
                <li>
                  <Link
                    href="/blog"
                    className={cn(
                      "text-sm text-brand-white/70 transition-colors hover:text-brand-teal",
                      locale === "ar" && "font-arabic",
                    )}
                  >
                    {locale === "ar" ? "المدونة" : "Blog"}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-brand-teal">
              {locale === "ar" ? "تابعنا" : "Follow Us"}
            </h4>
            <div className="flex flex-wrap gap-3">
              {(settings?.social_links ?? []).map((link) => {
                const Icon = iconMap[link.platform.toLowerCase()] ?? Globe;
                return (
                  <a
                    key={link.platform}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-teal/10 text-brand-teal transition-colors hover:bg-brand-teal hover:text-brand-white"
                    aria-label={link.platform}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-brand-white/10 pt-6 text-center text-sm text-brand-white/50">
          <p className={locale === "ar" ? "font-arabic" : ""}>
            {copyright.replace("{year}", String(year))}
          </p>
        </div>
      </div>
    </footer>
  );
}
