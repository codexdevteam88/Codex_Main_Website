/**
 * Maps raw Laravel API payloads into frontend PageContent shapes.
 */

import { resolveImageUrl } from "./utils";
import type {
  AboutContent,
  ClientsContent,
  ContactContent,
  DigitalMarketingContent,
  FaqContent,
  HeroContent,
  IndustriesContent,
  LocalizedString,
  NavSection,
  PageContent,
  PortfolioContent,
  ProcessContent,
  SeoMeta,
  ServiceItem,
  ServicesContent,
  SiteSettings,
  SocialLink,
  TechnologiesContent,
  WhyChooseUsContent,
} from "./types";

type SectionMeta = {
  badge?: LocalizedString;
  title?: LocalizedString;
  subtitle?: LocalizedString;
  description?: LocalizedString;
};

export type SiteSettingsApi = {
  id: number;
  company_name: LocalizedString;
  internal_name?: LocalizedString;
  tagline: LocalizedString;
  location: LocalizedString;
  whatsapp: string | null;
  email: string | null;
  phone: string | null;
  website_url?: string | null;
  hero?: Record<string, unknown> | null;
  about?: Record<string, unknown> | null;
  contact?: Record<string, unknown> | null;
  footer?: Record<string, unknown> | null;
  stats?: Array<Record<string, unknown>> | null;
  sections_content?: Record<string, SectionMeta> | null;
  logo_path?: string | null;
  favicon_path?: string | null;
  turnstile?: {
    enabled?: boolean;
    site_key?: string | null;
  };
  integrations?: {
    ga_measurement_id?: string | null;
    gtm_id?: string | null;
    live_chat_enabled?: boolean;
    live_chat_script?: string | null;
  };
  ga_measurement_id?: string | null;
  gtm_id?: string | null;
  turnstile_site_key?: string | null;
  turnstile_enabled?: boolean;
  live_chat_script?: string | null;
};

export type SectionApi = {
  id: number;
  key: string;
  label: LocalizedString;
  is_active: boolean;
  sort_order: number;
  show_in_nav: boolean;
};

export type ServiceApi = {
  id: number;
  title: LocalizedString;
  slug: string;
  description: LocalizedString;
  short_description: LocalizedString;
  icon?: string | null;
  image?: string | null;
  is_featured?: boolean;
  sort_order?: number;
};

export type TechnologyApi = {
  id: number;
  name: LocalizedString;
  category?: string | null;
  icon?: string | null;
  logo?: string | null;
  sort_order?: number;
};

export type IndustryApi = {
  id: number;
  name: LocalizedString;
  slug: string;
  description: LocalizedString;
  icon?: string | null;
};

export type ProjectApi = {
  id: number;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  short_description?: LocalizedString;
  client_name?: string | null;
  featured_image?: string | null;
  gallery?: string[] | null;
  project_url?: string | null;
  completed_at?: string | null;
  is_featured?: boolean;
  technologies?: Array<{ name: LocalizedString | string }>;
  industry?: { name: LocalizedString } | null;
};

export type ClientApi = {
  id: number;
  name: string;
  logo?: string | null;
  website_url?: string | null;
};

export type ProcessStepApi = {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  icon?: string | null;
  step_number?: number;
  sort_order?: number;
};

export type WhyChooseItemApi = {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  icon?: string | null;
};

export type MarketingServiceApi = {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  icon?: string | null;
};

export type FaqApi = {
  id: number;
  question: LocalizedString;
  answer: LocalizedString;
  sort_order?: number;
};

export type SocialLinkApi = {
  id: number;
  platform: string;
  url: string;
  icon?: string | null;
};

export type SeoApi = {
  id?: number;
  meta_title: LocalizedString;
  meta_description: LocalizedString;
  meta_keywords: LocalizedString;
  og_image?: string | null;
  twitter_handle?: string | null;
  canonical_url?: string | null;
  google_site_verification?: string | null;
  structured_data?: Record<string, unknown> | null;
  robots?: {
    index: boolean;
    follow: boolean;
  };
  updated_at?: string | null;
};

function readLocalized(
  source: Record<string, unknown> | null | undefined,
  field: string,
): LocalizedString {
  const value = source?.[field];
  if (value && typeof value === "object" && "en" in value) {
    return value as LocalizedString;
  }
  const en = source?.[`${field}_en`];
  const ar = source?.[`${field}_ar`];
  return {
    en: typeof en === "string" ? en : "",
    ar: typeof ar === "string" ? ar : "",
  };
}

function sectionMeta(
  site: SiteSettingsApi | null,
  key: string,
  fallbackTitle: LocalizedString,
): SectionMeta {
  const fromSite = site?.sections_content?.[key];
  return {
    badge: fromSite?.badge ?? { en: "", ar: "" },
    title: fromSite?.title ?? fallbackTitle,
    subtitle: fromSite?.subtitle ?? { en: "", ar: "" },
    description: fromSite?.description ?? { en: "", ar: "" },
  };
}

export function mapSiteSettings(
  site: SiteSettingsApi | null,
  seo: SeoApi | null,
  socialLinks: SocialLinkApi[] | null,
): SiteSettings | null {
  if (!site) return null;

  const footer = (site.footer ?? {}) as Record<string, unknown>;
  const seoMeta: SeoMeta = {
    title: seo?.meta_title ?? site.company_name,
    description: seo?.meta_description ?? { en: "", ar: "" },
    keywords: seo?.meta_keywords ?? { en: "", ar: "" },
    og_image: resolveImageUrl(seo?.og_image),
    canonical_url: seo?.canonical_url ?? null,
    twitter_handle: seo?.twitter_handle ?? null,
    google_site_verification: seo?.google_site_verification ?? null,
    structured_data: seo?.structured_data ?? null,
    robots: seo?.robots,
  };

  const links: SocialLink[] = (socialLinks ?? []).map((link) => ({
    platform: link.platform,
    url: link.url,
    icon: link.icon,
  }));

  return {
    site_name: site.company_name,
    logo_url: resolveImageUrl(site.logo_path),
    logo_dark_url: resolveImageUrl(site.logo_path),
    favicon_url: resolveImageUrl(site.favicon_path),
    whatsapp_number: site.whatsapp ?? "",
    whatsapp_message: site.tagline,
    email: site.email,
    phone: site.phone,
    address: site.location,
    social_links: links,
    seo: seoMeta,
    integrations: {
      ga_measurement_id:
        site.integrations?.ga_measurement_id ?? site.ga_measurement_id ?? null,
      gtm_id: site.integrations?.gtm_id ?? site.gtm_id ?? null,
      turnstile_site_key:
        site.turnstile?.site_key ?? site.turnstile_site_key ?? null,
      turnstile_enabled:
        site.turnstile?.enabled ?? site.turnstile_enabled ?? false,
      live_chat_script:
        site.integrations?.live_chat_script ?? site.live_chat_script ?? null,
    },
    footer_text: readLocalized(footer, "description"),
    copyright: readLocalized(footer, "copyright"),
    tagline: site.tagline,
  };
}

export function mapSections(sections: SectionApi[] | null): NavSection[] {
  return (sections ?? [])
    .filter((section) => section.is_active && section.show_in_nav)
    .map((section) => ({
      id: String(section.id),
      slug: section.key,
      label: section.label,
      order: section.sort_order,
      is_visible: section.is_active && section.show_in_nav,
    }))
    .sort((a, b) => a.order - b.order);
}

export function mapHero(site: SiteSettingsApi | null): HeroContent | null {
  if (!site?.hero) return null;
  const hero = site.hero as Record<string, unknown>;
  const stats = (site.stats ?? []).map((stat, index) => ({
    id: index + 1,
    value: String(stat.value ?? ""),
    label: readLocalized(stat as Record<string, unknown>, "label"),
  }));

  const heroTagline = readLocalized(hero, "tagline");
  const badge = heroTagline.en ? heroTagline : site.tagline;

  return {
    badge,
    title: readLocalized(hero, "title"),
    subtitle: readLocalized(hero, "subtitle"),
    description: readLocalized(hero, "description"),
    cta_primary: readLocalized(hero, "cta_primary"),
    cta_primary_url: String(hero.cta_primary_url ?? "#contact"),
    cta_secondary: readLocalized(hero, "cta_secondary"),
    cta_secondary_url: String(
      hero.cta_secondary_url ?? `https://wa.me/${(site.whatsapp ?? "").replace(/\D/g, "")}`,
    ),
    image_url: resolveImageUrl(
      typeof hero.image === "string" ? hero.image : (hero.background_image as string),
    ),
    stats,
  };
}

export function mapAbout(site: SiteSettingsApi | null): AboutContent | null {
  if (!site?.about) return null;
  const about = site.about as Record<string, unknown>;
  const stats = (site.stats ?? []).map((stat, index) => ({
    id: index + 1,
    title: readLocalized(stat as Record<string, unknown>, "label"),
    description: { en: String(stat.value ?? ""), ar: String(stat.value ?? "") },
    icon: typeof stat.icon === "string" ? stat.icon : "CheckCircle2",
  }));

  return {
    badge: readLocalized(about, "badge"),
    title: readLocalized(about, "heading").en
      ? readLocalized(about, "heading")
      : readLocalized(about, "title"),
    subtitle: readLocalized(about, "subtitle"),
    description: readLocalized(about, "description"),
    image_url: resolveImageUrl(typeof about.image === "string" ? about.image : null),
    features: stats,
    cta_text: readLocalized(about, "cta_text"),
    cta_url: String(about.cta_url ?? "#contact"),
    mission: readLocalized(about, "mission"),
    vision: readLocalized(about, "vision"),
  };
}

export function mapServices(
  site: SiteSettingsApi | null,
  services: ServiceApi[] | null,
): ServicesContent | null {
  const meta = sectionMeta(site, "services", {
    en: "Our Services",
    ar: "خدماتنا",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: meta.title ?? { en: "Our Services", ar: "خدماتنا" },
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: meta.description ?? { en: "", ar: "" },
    items: (services ?? []).map(
      (service): ServiceItem => ({
        id: service.id,
        slug: service.slug,
        title: service.title,
        description: service.short_description?.en
          ? service.short_description
          : service.description,
        icon: service.icon,
        image_url: resolveImageUrl(service.image),
        features: [],
      }),
    ),
  };
}

export function mapTechnologies(
  site: SiteSettingsApi | null,
  technologies: TechnologyApi[] | null,
): TechnologiesContent | null {
  const meta = sectionMeta(site, "technologies", {
    en: "Technologies",
    ar: "التقنيات",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: meta.title ?? { en: "Technologies", ar: "التقنيات" },
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: meta.description ?? { en: "", ar: "" },
    items: (technologies ?? []).map((tech) => ({
      id: tech.id,
      name: tech.name,
      category: { en: tech.category ?? "", ar: tech.category ?? "" },
      icon: tech.icon,
      logo_url: resolveImageUrl(tech.logo),
    })),
  };
}

export function mapIndustries(
  site: SiteSettingsApi | null,
  industries: IndustryApi[] | null,
): IndustriesContent | null {
  const meta = sectionMeta(site, "industries", {
    en: "Industries",
    ar: "القطاعات",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: meta.title ?? { en: "Industries", ar: "القطاعات" },
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: meta.description ?? { en: "", ar: "" },
    items: (industries ?? []).map((industry) => ({
      id: industry.id,
      title: industry.name,
      description: industry.description,
      icon: industry.icon,
    })),
  };
}

export function mapPortfolio(
  site: SiteSettingsApi | null,
  projects: ProjectApi[] | null,
): PortfolioContent | null {
  const meta = sectionMeta(site, "projects", {
    en: "Portfolio",
    ar: "أعمالنا",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: meta.title ?? { en: "Portfolio", ar: "أعمالنا" },
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: meta.description ?? { en: "", ar: "" },
    items: (projects ?? []).map((project) => ({
      id: project.id,
      slug: project.slug,
      title: project.title,
      description: project.short_description?.en
        ? project.short_description
        : project.description,
      category: project.industry?.name ?? { en: "Project", ar: "مشروع" },
      image_url: resolveImageUrl(project.featured_image),
      project_url: project.project_url,
      client_name: project.client_name ?? null,
      completed_at: project.completed_at ?? null,
      is_featured: project.is_featured ?? false,
      technologies: (project.technologies ?? []).map((tech) =>
        typeof tech.name === "string" ? tech.name : tech.name.en,
      ),
    })),
  };
}

export function mapClients(
  site: SiteSettingsApi | null,
  clients: ClientApi[] | null,
): ClientsContent | null {
  const meta = sectionMeta(site, "clients", {
    en: "Our Clients",
    ar: "عملاؤنا",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: meta.title ?? { en: "Our Clients", ar: "عملاؤنا" },
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: meta.description ?? { en: "", ar: "" },
    items: (clients ?? []).map((client) => ({
      id: client.id,
      name: client.name,
      logo_url: resolveImageUrl(client.logo),
      website_url: client.website_url,
    })),
  };
}

export function mapProcess(
  site: SiteSettingsApi | null,
  steps: ProcessStepApi[] | null,
): ProcessContent | null {
  const meta = sectionMeta(site, "process", {
    en: "Our Process",
    ar: "عمليتنا",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: meta.title ?? { en: "Our Process", ar: "عمليتنا" },
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: meta.description ?? { en: "", ar: "" },
    steps: (steps ?? []).map((step, index) => ({
      id: step.id,
      step_number: step.step_number ?? step.sort_order ?? index + 1,
      title: step.title,
      description: step.description,
      icon: step.icon,
    })),
  };
}

export function mapWhyChooseUs(
  site: SiteSettingsApi | null,
  items: WhyChooseItemApi[] | null,
): WhyChooseUsContent | null {
  const meta = sectionMeta(site, "why-choose-us", {
    en: "Why Choose Us",
    ar: "لماذا نحن",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: meta.title ?? { en: "Why Choose Us", ar: "لماذا نحن" },
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: meta.description ?? { en: "", ar: "" },
    items: (items ?? []).map((item) => ({
      id: item.id,
      title: item.title,
      description: item.description,
      icon: item.icon,
    })),
    image_url: null,
  };
}

export function mapDigitalMarketing(
  site: SiteSettingsApi | null,
  services: MarketingServiceApi[] | null,
): DigitalMarketingContent | null {
  const meta = sectionMeta(site, "marketing", {
    en: "Digital Marketing",
    ar: "التسويق الرقمي",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: meta.title ?? { en: "Digital Marketing", ar: "التسويق الرقمي" },
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: meta.description ?? { en: "", ar: "" },
    features: (services ?? []).map((service) => ({
      id: service.id,
      title: service.title,
      description: service.description,
      icon: service.icon,
    })),
    cta_text: readLocalized(site?.contact as Record<string, unknown>, "cta_text"),
    cta_url: "#contact",
    image_url: null,
  };
}

export function mapFaq(
  site: SiteSettingsApi | null,
  faqs: FaqApi[] | null,
): FaqContent | null {
  const meta = sectionMeta(site, "faqs", {
    en: "FAQ",
    ar: "الأسئلة الشائعة",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: meta.title ?? { en: "FAQ", ar: "الأسئلة الشائعة" },
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: meta.description ?? { en: "", ar: "" },
    items: (faqs ?? []).map((faq) => ({
      id: faq.id,
      question: faq.question,
      answer: faq.answer,
      order: faq.sort_order ?? 0,
    })),
  };
}

export function mapContact(site: SiteSettingsApi | null): ContactContent | null {
  if (!site) return null;
  const contact = (site.contact ?? {}) as Record<string, unknown>;
  const meta = sectionMeta(site, "contact", {
    en: "Contact Us",
    ar: "تواصل معنا",
  });

  return {
    badge: meta.badge ?? { en: "", ar: "" },
    title: readLocalized(contact, "title").en
      ? readLocalized(contact, "title")
      : (meta.title ?? { en: "Contact Us", ar: "تواصل معنا" }),
    subtitle: meta.subtitle ?? { en: "", ar: "" },
    description: readLocalized(contact, "description"),
    form_title: readLocalized(contact, "form_title"),
    form_subtitle: readLocalized(contact, "form_subtitle"),
    submit_button: readLocalized(contact, "submit_button"),
    success_message: readLocalized(contact, "success_message"),
    error_message: readLocalized(contact, "error_message"),
    info: {
      email: site.email,
      phone: site.phone,
      address: site.location,
      working_hours: readLocalized(contact, "working_hours"),
      map_embed_url:
        typeof contact.map_embed_url === "string" ? contact.map_embed_url : null,
    },
  };
}

export function assemblePageContent(input: {
  site: SiteSettingsApi | null;
  seo: SeoApi | null;
  socialLinks: SocialLinkApi[] | null;
  sections: SectionApi[] | null;
  services: ServiceApi[] | null;
  technologies: TechnologyApi[] | null;
  industries: IndustryApi[] | null;
  projects: ProjectApi[] | null;
  clients: ClientApi[] | null;
  processSteps: ProcessStepApi[] | null;
  whyChooseItems: WhyChooseItemApi[] | null;
  marketingServices: MarketingServiceApi[] | null;
  faqs: FaqApi[] | null;
}): Partial<PageContent> {
  const settings = mapSiteSettings(input.site, input.seo, input.socialLinks);

  return {
    ...(settings && { settings }),
    sections: mapSections(input.sections),
    hero: mapHero(input.site) ?? undefined,
    about: mapAbout(input.site) ?? undefined,
    services: mapServices(input.site, input.services) ?? undefined,
    technologies: mapTechnologies(input.site, input.technologies) ?? undefined,
    industries: mapIndustries(input.site, input.industries) ?? undefined,
    portfolio: mapPortfolio(input.site, input.projects) ?? undefined,
    clients: mapClients(input.site, input.clients) ?? undefined,
    process: mapProcess(input.site, input.processSteps) ?? undefined,
    whyChooseUs: mapWhyChooseUs(input.site, input.whyChooseItems) ?? undefined,
    digitalMarketing:
      mapDigitalMarketing(input.site, input.marketingServices) ?? undefined,
    faq: mapFaq(input.site, input.faqs) ?? undefined,
    contact: mapContact(input.site) ?? undefined,
  };
}
