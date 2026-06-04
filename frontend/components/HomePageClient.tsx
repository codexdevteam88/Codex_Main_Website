"use client";

/**
 * Client page shell applying locale-specific font and direction.
 */

import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { DigitalMarketingSection } from "@/components/sections/DigitalMarketingSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { PortfolioSection } from "@/components/sections/PortfolioSection";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { TechnologiesSection } from "@/components/sections/TechnologiesSection";
import { TrustSignals } from "@/components/sections/TrustSignals";
import { WhyChooseUsSection } from "@/components/sections/WhyChooseUsSection";
import { BackToTop } from "@/components/ui/BackToTop";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { useLanguage } from "@/lib/i18n";
import type { PageContent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useEffect } from "react";

interface HomePageClientProps {
  content: Partial<PageContent>;
  showBlogLink?: boolean;
}

export function HomePageClient({ content, showBlogLink = false }: HomePageClientProps) {
  const { locale, direction } = useLanguage();

  useEffect(() => {
    document.body.className = cn(
      locale === "ar" ? "font-arabic" : "font-sans",
      "antialiased",
    );
  }, [locale]);

  return (
    <div dir={direction} className="min-h-screen">
      <Header
        settings={content.settings ?? null}
        sections={content.sections ?? null}
        showBlogLink={showBlogLink}
      />
      <main>
        <HeroSection content={content.hero ?? null} />
        <TrustSignals
          serviceCount={content.services?.items.length}
          technologyCount={content.technologies?.items.length}
          projectCount={content.portfolio?.items.length}
          clientCount={content.clients?.items.length}
        />
        <AboutSection content={content.about ?? null} />
        <ServicesSection content={content.services ?? null} />
        <TechnologiesSection content={content.technologies ?? null} />
        <IndustriesSection content={content.industries ?? null} />
        <PortfolioSection content={content.portfolio ?? null} />
        <ClientsSection content={content.clients ?? null} />
        <ProcessSection content={content.process ?? null} />
        <WhyChooseUsSection content={content.whyChooseUs ?? null} />
        <DigitalMarketingSection content={content.digitalMarketing ?? null} />
        <FAQSection content={content.faq ?? null} />
        <ContactSection
          content={content.contact ?? null}
          integrations={content.settings?.integrations ?? null}
        />
      </main>
      <Footer settings={content.settings ?? null} sections={content.sections ?? null} />
      <WhatsAppFloat settings={content.settings ?? null} />
      <BackToTop />
    </div>
  );
}
