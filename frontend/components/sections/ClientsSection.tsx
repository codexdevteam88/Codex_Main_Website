"use client";

/**
 * Clients section with logo grid from API.
 */

import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { resolveImageUrl } from "@/lib/api";
import { useLanguage } from "@/lib/i18n";
import type { ClientsContent } from "@/lib/types";
import { cn, EMPTY_TEXT, LOADING_TEXT } from "@/lib/utils";
import Image from "next/image";

interface ClientsSectionProps {
  content: ClientsContent | null;
}

export function ClientsSection({ content }: ClientsSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;

  return (
    <SectionWrapper id="clients">
      <SectionHeader
        loading={loading}
        badge={content ? t(content.badge) : undefined}
        title={content ? t(content.title) : LOADING_TEXT[locale]}
        subtitle={content ? t(content.subtitle) : undefined}
        description={content ? t(content.description) : undefined}
      />

      {!loading && (
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {content.items.length > 0 ? (
            content.items.map((client) => {
              const logoUrl = resolveImageUrl(client.logo_url);
              const Wrapper = client.website_url ? "a" : "div";
              const wrapperProps = client.website_url
                ? {
                    href: client.website_url,
                    target: "_blank" as const,
                    rel: "noopener noreferrer",
                  }
                : {};

              return (
                <Wrapper
                  key={client.id}
                  {...wrapperProps}
                  className="flex h-24 items-center justify-center rounded-2xl border border-brand-teal/10 bg-white/50 p-4 transition-all hover:border-brand-teal/30 hover:shadow-md dark:bg-brand-dark-navy/30"
                >
                  {logoUrl ? (
                    <Image
                      src={logoUrl}
                      alt={client.name}
                      width={120}
                      height={60}
                      loading="lazy"
                      sizes="(max-width: 640px) 50vw, 120px"
                      className="max-h-12 w-auto object-contain opacity-70 grayscale transition-all hover:opacity-100 hover:grayscale-0"
                    />
                  ) : (
                    <span className="text-center text-sm font-medium text-brand-muted">
                      {client.name}
                    </span>
                  )}
                </Wrapper>
              );
            })
          ) : (
            <p className="col-span-full text-center text-brand-muted">
              {EMPTY_TEXT[locale]}
            </p>
          )}
        </div>
      )}
    </SectionWrapper>
  );
}
