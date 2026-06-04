"use client";

/**
 * Floating WhatsApp contact button driven by API settings.
 */

import { useLanguage } from "@/lib/i18n";
import { trackLeadEvent } from "@/lib/analytics/events";
import type { SiteSettings } from "@/lib/types";
import { cn, formatWhatsAppUrl } from "@/lib/utils";
import { MessageCircle } from "lucide-react";

interface WhatsAppFloatProps {
  settings: SiteSettings | null;
}

export function WhatsAppFloat({ settings }: WhatsAppFloatProps) {
  const { t } = useLanguage();

  const phone = settings?.whatsapp_number ?? "96550671419";
  const message = settings?.whatsapp_message
    ? t(settings.whatsapp_message)
    : "";
  const href = formatWhatsAppUrl(phone, message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact on WhatsApp"
      onClick={() => {
        trackLeadEvent("whatsapp_click");
        trackLeadEvent("generate_lead", { lead_source: "whatsapp_float" });
      }}
      className={cn(
        "fixed bottom-6 z-40 flex h-14 w-14 items-center justify-center rounded-full",
        "bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30",
        "transition-transform duration-300 hover:scale-110",
        "end-6 animate-pulse hover:animate-none",
      )}
    >
      <MessageCircle className="h-7 w-7" />
    </a>
  );
}

export function WhatsAppLink({
  settings,
  className,
}: {
  settings: SiteSettings | null;
  className?: string;
}) {
  const { t } = useLanguage();
  const phone = settings?.whatsapp_number ?? "96550671419";
  const message = settings?.whatsapp_message
    ? t(settings.whatsapp_message)
    : "";
  const href = formatWhatsAppUrl(phone, message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      WhatsApp
    </a>
  );
}
