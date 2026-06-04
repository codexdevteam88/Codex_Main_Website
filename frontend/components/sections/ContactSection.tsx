"use client";

/**
 * Contact section with React Hook Form, Turnstile CAPTCHA, and API submission.
 */

import { SectionHeader, SectionWrapper } from "@/components/layout/SectionWrapper";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { submitContactForm } from "@/lib/api";
import { trackLeadEvent } from "@/lib/analytics/events";
import { useLanguage } from "@/lib/i18n";
import type { ContactContent, SiteIntegrations } from "@/lib/types";
import { cn, LOADING_TEXT } from "@/lib/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import { Turnstile, type TurnstileInstance } from "@marsidev/react-turnstile";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

interface ContactSectionProps {
  content: ContactContent | null;
  integrations?: SiteIntegrations | null;
}

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  company_name: z.string().optional(),
  service_interest: z.string().optional(),
  budget_range: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function ContactSection({ content, integrations }: ContactSectionProps) {
  const { t, locale } = useLanguage();
  const loading = !content;
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const turnstileRef = useRef<TurnstileInstance>(null);

  const turnstileEnabled = Boolean(
    integrations?.turnstile_enabled && integrations.turnstile_site_key,
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      company_name: "",
      service_interest: "",
      budget_range: "",
      message: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    if (turnstileEnabled && !turnstileToken) {
      setSubmitStatus("error");
      setStatusMessage(
        locale === "ar"
          ? "يرجى إكمال التحقق الأمني."
          : "Please complete the security verification.",
      );
      return;
    }

    setSubmitStatus("idle");
    const response = await submitContactForm({
      ...values,
      locale,
      turnstile_token: turnstileToken ?? undefined,
    });

    if (response.success) {
      setSubmitStatus("success");
      setStatusMessage(t(response.message));
      trackLeadEvent("contact_submit");
      trackLeadEvent("generate_lead", { lead_source: "contact_form" });
      reset();
      setTurnstileToken(null);
      turnstileRef.current?.reset();
    } else {
      setSubmitStatus("error");
      setStatusMessage(
        t(response.message) ||
          (content ? t(content.error_message) : "Submission failed."),
      );
      turnstileRef.current?.reset();
      setTurnstileToken(null);
    }
  };

  const labels = {
    name: locale === "ar" ? "الاسم" : "Name",
    email: locale === "ar" ? "البريد الإلكتروني" : "Email",
    phone: locale === "ar" ? "الهاتف" : "Phone",
    company_name: locale === "ar" ? "اسم الشركة" : "Company Name",
    service_interest: locale === "ar" ? "الخدمة المطلوبة" : "Service Interest",
    budget_range: locale === "ar" ? "الميزانية (اختياري)" : "Budget Range (optional)",
    message: locale === "ar" ? "الرسالة" : "Message",
  };

  return (
    <SectionWrapper id="contact" background="alt">
      <SectionHeader
        loading={loading}
        badge={content ? t(content.badge) : undefined}
        title={content ? t(content.title) : LOADING_TEXT[locale]}
        subtitle={content ? t(content.subtitle) : undefined}
        description={content ? t(content.description) : undefined}
      />

      {!loading && (
        <div className="grid gap-10 lg:grid-cols-5">
          <Card className="lg:col-span-2" padding="lg">
            <h3
              className={cn(
                "mb-2 text-xl font-semibold text-brand-deep-navy dark:text-brand-white",
                locale === "ar" && "font-arabic",
              )}
            >
              {t(content.form_title)}
            </h3>
            <p
              className={cn(
                "mb-6 text-sm text-brand-muted dark:text-brand-white/60",
                locale === "ar" && "font-arabic",
              )}
            >
              {t(content.form_subtitle)}
            </p>

            <div className="space-y-4">
              {content.info.email && (
                <a
                  href={`mailto:${content.info.email}`}
                  className="flex items-center gap-3 text-brand-muted transition-colors hover:text-brand-teal dark:text-brand-white/70"
                >
                  <Mail className="h-5 w-5 shrink-0 text-brand-teal" />
                  {content.info.email}
                </a>
              )}
              {content.info.phone && (
                <a
                  href={`tel:${content.info.phone}`}
                  className="flex items-center gap-3 text-brand-muted transition-colors hover:text-brand-teal dark:text-brand-white/70"
                >
                  <Phone className="h-5 w-5 shrink-0 text-brand-teal" />
                  {content.info.phone}
                </a>
              )}
              {t(content.info.address) && (
                <p className="flex items-start gap-3 text-brand-muted dark:text-brand-white/70">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <span className={locale === "ar" ? "font-arabic" : ""}>
                    {t(content.info.address)}
                  </span>
                </p>
              )}
              {t(content.info.working_hours) && (
                <p className="flex items-start gap-3 text-brand-muted dark:text-brand-white/70">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  <span className={locale === "ar" ? "font-arabic" : ""}>
                    {t(content.info.working_hours)}
                  </span>
                </p>
              )}
            </div>

            {content.info.map_embed_url && (
              <div className="mt-6 overflow-hidden rounded-xl">
                <iframe
                  src={content.info.map_embed_url}
                  title="Location map"
                  className="h-48 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </Card>

          <Card className="lg:col-span-3" padding="lg">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className={cn(
                      "mb-1.5 block text-sm font-medium text-brand-deep-navy dark:text-brand-white",
                      locale === "ar" && "font-arabic",
                    )}
                  >
                    {labels.name} *
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register("name")}
                    className={cn(
                      "w-full rounded-xl border border-brand-teal/20 bg-white/50 px-4 py-2.5",
                      "text-brand-deep-navy outline-none transition-colors focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20",
                      "dark:border-brand-teal/30 dark:bg-brand-deep-navy/50 dark:text-brand-white",
                      locale === "ar" && "font-arabic",
                    )}
                  />
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className={cn(
                      "mb-1.5 block text-sm font-medium text-brand-deep-navy dark:text-brand-white",
                      locale === "ar" && "font-arabic",
                    )}
                  >
                    {labels.email} *
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    className={cn(
                      "w-full rounded-xl border border-brand-teal/20 bg-white/50 px-4 py-2.5",
                      "text-brand-deep-navy outline-none transition-colors focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20",
                      "dark:border-brand-teal/30 dark:bg-brand-deep-navy/50 dark:text-brand-white",
                    )}
                  />
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="phone"
                    className={cn(
                      "mb-1.5 block text-sm font-medium text-brand-deep-navy dark:text-brand-white",
                      locale === "ar" && "font-arabic",
                    )}
                  >
                    {labels.phone}
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    className={cn(
                      "w-full rounded-xl border border-brand-teal/20 bg-white/50 px-4 py-2.5",
                      "text-brand-deep-navy outline-none transition-colors focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20",
                      "dark:border-brand-teal/30 dark:bg-brand-deep-navy/50 dark:text-brand-white",
                    )}
                  />
                </div>

                <div>
                  <label
                    htmlFor="company_name"
                    className={cn(
                      "mb-1.5 block text-sm font-medium text-brand-deep-navy dark:text-brand-white",
                      locale === "ar" && "font-arabic",
                    )}
                  >
                    {labels.company_name}
                  </label>
                  <input
                    id="company_name"
                    type="text"
                    {...register("company_name")}
                    className={cn(
                      "w-full rounded-xl border border-brand-teal/20 bg-white/50 px-4 py-2.5",
                      "text-brand-deep-navy outline-none transition-colors focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20",
                      "dark:border-brand-teal/30 dark:bg-brand-deep-navy/50 dark:text-brand-white",
                      locale === "ar" && "font-arabic",
                    )}
                  />
                </div>

                <div>
                  <label
                    htmlFor="service_interest"
                    className={cn(
                      "mb-1.5 block text-sm font-medium text-brand-deep-navy dark:text-brand-white",
                      locale === "ar" && "font-arabic",
                    )}
                  >
                    {labels.service_interest}
                  </label>
                  <input
                    id="service_interest"
                    type="text"
                    {...register("service_interest")}
                    className={cn(
                      "w-full rounded-xl border border-brand-teal/20 bg-white/50 px-4 py-2.5",
                      "text-brand-deep-navy outline-none transition-colors focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20",
                      "dark:border-brand-teal/30 dark:bg-brand-deep-navy/50 dark:text-brand-white",
                      locale === "ar" && "font-arabic",
                    )}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="budget_range"
                  className={cn(
                    "mb-1.5 block text-sm font-medium text-brand-deep-navy dark:text-brand-white",
                    locale === "ar" && "font-arabic",
                  )}
                >
                  {labels.budget_range}
                </label>
                <input
                  id="budget_range"
                  type="text"
                  {...register("budget_range")}
                  className={cn(
                    "w-full rounded-xl border border-brand-teal/20 bg-white/50 px-4 py-2.5",
                    "text-brand-deep-navy outline-none transition-colors focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20",
                    "dark:border-brand-teal/30 dark:bg-brand-deep-navy/50 dark:text-brand-white",
                    locale === "ar" && "font-arabic",
                  )}
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className={cn(
                    "mb-1.5 block text-sm font-medium text-brand-deep-navy dark:text-brand-white",
                    locale === "ar" && "font-arabic",
                  )}
                >
                  {labels.message} *
                </label>
                <textarea
                  id="message"
                  rows={5}
                  {...register("message")}
                  className={cn(
                    "w-full resize-none rounded-xl border border-brand-teal/20 bg-white/50 px-4 py-2.5",
                    "text-brand-deep-navy outline-none transition-colors focus:border-brand-teal focus:ring-2 focus:ring-brand-teal/20",
                    "dark:border-brand-teal/30 dark:bg-brand-deep-navy/50 dark:text-brand-white",
                    locale === "ar" && "font-arabic",
                  )}
                />
                {errors.message && (
                  <p className="mt-1 text-sm text-red-500">{errors.message.message}</p>
                )}
              </div>

              {turnstileEnabled && integrations?.turnstile_site_key && (
                <div className="flex justify-start">
                  <Turnstile
                    ref={turnstileRef}
                    siteKey={integrations.turnstile_site_key}
                    onSuccess={setTurnstileToken}
                    onExpire={() => setTurnstileToken(null)}
                    onError={() => setTurnstileToken(null)}
                    options={{ theme: "auto", size: "normal" }}
                  />
                </div>
              )}

              {submitStatus !== "idle" && (
                <div
                  className={cn(
                    "rounded-xl px-4 py-3 text-sm",
                    submitStatus === "success"
                      ? "bg-brand-teal/10 text-brand-teal"
                      : "bg-red-500/10 text-red-600",
                    locale === "ar" && "font-arabic",
                  )}
                  role="alert"
                >
                  {statusMessage}
                </div>
              )}

              <Button
                type="submit"
                size="lg"
                isLoading={isSubmitting}
                disabled={isSubmitting || (turnstileEnabled && !turnstileToken)}
              >
                {t(content.submit_button)}
              </Button>
            </form>
          </Card>
        </div>
      )}
    </SectionWrapper>
  );
}
