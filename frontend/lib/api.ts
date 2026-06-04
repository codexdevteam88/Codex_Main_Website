/**
 * Server-side API client for Laravel CMS endpoints.
 * All business content is fetched remotely with safe fallbacks.
 */

import {
  assemblePageContent,
  type ClientApi,
  type FaqApi,
  type IndustryApi,
  type MarketingServiceApi,
  type ProcessStepApi,
  type ProjectApi,
  type SectionApi,
  type SeoApi,
  type ServiceApi,
  type SiteSettingsApi,
  type SocialLinkApi,
  type TechnologyApi,
  type WhyChooseItemApi,
  mapSiteSettings,
  mapSections,
} from "./assemble-content";
import type {
  ApiResponse,
  BlogPost,
  BlogSettings,
  ContactFormPayload,
  ContactFormResponse,
  LegalPage,
  Locale,
  LocalizedString,
  NavSection,
  PageContent,
  PaginatedMeta,
  PaginatedPosts,
  ProjectDetail,
  ProjectListItem,
  ServiceDetail,
  SiteSettings,
} from "./types";
import { resolveImageUrl } from "./utils";

const REVALIDATE_SECONDS = Number(
  process.env.NEXT_PUBLIC_REVALIDATE_SECONDS ?? "60",
);

/**
 * Server-side requests use INTERNAL_API_URL (Docker: http://backend:8080/api in production).
 * Browser requests use NEXT_PUBLIC_API_URL (public HTTPS URL).
 */
export function getApiBaseUrl(): string {
  if (typeof window === "undefined" && process.env.INTERNAL_API_URL) {
    return process.env.INTERNAL_API_URL.replace(/\/$/, "");
  }
  return (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api").replace(
    /\/$/,
    "",
  );
}

type FetchOptions = {
  cache?: RequestCache;
  revalidate?: number | false;
};

/**
 * Generic fetch wrapper with error handling and Next.js caching.
 */
async function apiFetch<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<T | null> {
  const { cache, revalidate = REVALIDATE_SECONDS } = options;

  const url = `${getApiBaseUrl()}${endpoint}`;

  try {
    const response = await fetch(url, {
      cache: cache ?? "force-cache",
      next:
        revalidate === false
          ? { revalidate: 0 }
          : { revalidate: revalidate as number },
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      console.error(
        `[API] ${endpoint} failed: ${response.status} ${response.statusText}`,
      );
      return null;
    }

    const json = (await response.json()) as ApiResponse<T> | T;
    if (json && typeof json === "object" && "data" in json) {
      return (json as ApiResponse<T>).data;
    }
    return json as T;
  } catch (error) {
    console.error(`[API] ${endpoint} error:`, error);
    return null;
  }
}

type PaginatedApiResponse<T> = {
  data: T;
  meta: PaginatedMeta;
};

async function apiFetchPaginated<T>(
  endpoint: string,
  options: FetchOptions = {},
): Promise<PaginatedApiResponse<T> | null> {
  const url = `${getApiBaseUrl()}${endpoint}`;

  try {
    const response = await fetch(url, {
      cache: options.cache ?? "force-cache",
      next:
        options.revalidate === false
          ? { revalidate: 0 }
          : { revalidate: (options.revalidate ?? REVALIDATE_SECONDS) as number },
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      console.error(
        `[API] ${endpoint} failed: ${response.status} ${response.statusText}`,
      );
      return null;
    }

    return (await response.json()) as PaginatedApiResponse<T>;
  } catch (error) {
    console.error(`[API] ${endpoint} error:`, error);
    return null;
  }
}

export async function fetchSiteSettingsRaw(): Promise<SiteSettingsApi | null> {
  return apiFetch<SiteSettingsApi>("/site-settings");
}

export async function fetchSeoRaw(): Promise<SeoApi | null> {
  return apiFetch<SeoApi>("/seo");
}

/** Alias for SEO endpoint used by layout, robots, and metadata helpers. */
export async function fetchSeo(): Promise<SeoApi | null> {
  return fetchSeoRaw();
}

type PostApi = {
  id: number;
  slug: string;
  title: LocalizedString;
  excerpt?: LocalizedString;
  content?: LocalizedString;
  featured_image?: string | null;
  og_image?: string | null;
  author_name?: string | null;
  published_at?: string | null;
  updated_at?: string | null;
  meta_title?: LocalizedString;
  meta_description?: LocalizedString;
  meta_keywords?: LocalizedString;
  focus_keyword?: LocalizedString;
  canonical_url?: string | null;
  robots?: { index: boolean; follow: boolean };
  reading_time_minutes?: number | null;
  tags?: string[];
  sort_order?: number;
};

type BlogSettingApi = {
  page_badge: LocalizedString;
  page_title: LocalizedString;
  page_subtitle: LocalizedString;
  page_description: LocalizedString;
  meta_title: LocalizedString;
  meta_description: LocalizedString;
  meta_keywords: LocalizedString;
  og_image?: string | null;
  show_in_header?: boolean;
  is_active?: boolean;
};

type LegalPageApi = {
  id: number;
  slug: string;
  title: LocalizedString;
  content: LocalizedString;
  updated_at?: string | null;
};

type ProjectApiItem = {
  id: number;
  slug: string;
  title: LocalizedString;
  description?: LocalizedString;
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

function mapBlogPost(api: PostApi): BlogPost {
  return {
    id: api.id,
    slug: api.slug,
    title: api.title,
    excerpt: api.excerpt ?? { en: "", ar: "" },
    content: api.content,
    featured_image: resolveImageUrl(api.featured_image),
    og_image: resolveImageUrl(api.og_image ?? api.featured_image),
    author_name: api.author_name ?? null,
    published_at: api.published_at ?? null,
    updated_at: api.updated_at ?? null,
    meta_title: api.meta_title ?? api.title,
    meta_description: api.meta_description ?? { en: "", ar: "" },
    meta_keywords: api.meta_keywords ?? { en: "", ar: "" },
    focus_keyword: api.focus_keyword ?? { en: "", ar: "" },
    canonical_url: api.canonical_url ?? null,
    robots: api.robots,
    reading_time_minutes: api.reading_time_minutes ?? null,
    tags: api.tags ?? [],
    sort_order: api.sort_order,
  };
}

function mapBlogSettings(api: BlogSettingApi): BlogSettings {
  return {
    page_badge: api.page_badge,
    page_title: api.page_title,
    page_subtitle: api.page_subtitle,
    page_description: api.page_description,
    meta_title: api.meta_title,
    meta_description: api.meta_description,
    meta_keywords: api.meta_keywords,
    og_image: resolveImageUrl(api.og_image),
    show_in_header: api.show_in_header ?? true,
    is_active: api.is_active ?? true,
  };
}

export async function fetchBlogSettings(): Promise<BlogSettings | null> {
  const data = await apiFetch<BlogSettingApi | null>("/blog-settings");
  return data ? mapBlogSettings(data) : null;
}

function mapLegalPage(api: LegalPageApi): LegalPage {
  return {
    id: api.id,
    slug: api.slug,
    title: api.title,
    content: api.content,
    updated_at: api.updated_at ?? null,
  };
}

function mapProjectListItem(api: ProjectApiItem): ProjectListItem {
  return {
    id: api.id,
    slug: api.slug,
    title: api.title,
    short_description: api.short_description ?? { en: "", ar: "" },
    featured_image: resolveImageUrl(api.featured_image),
    is_featured: api.is_featured ?? false,
  };
}

function mapProjectDetail(api: ProjectApiItem): ProjectDetail {
  const description = api.description ?? { en: "", ar: "" };
  const shortDescription = api.short_description ?? description;

  return {
    id: api.id,
    slug: api.slug,
    title: api.title,
    description: shortDescription,
    full_description: description,
    category: api.industry?.name ?? { en: "Project", ar: "مشروع" },
    image_url: resolveImageUrl(api.featured_image),
    gallery: (api.gallery ?? [])
      .map((item) => resolveImageUrl(item))
      .filter((item): item is string => Boolean(item)),
    project_url: api.project_url ?? null,
    client_name: api.client_name ?? null,
    completed_at: api.completed_at ?? null,
    is_featured: api.is_featured ?? false,
    technologies: (api.technologies ?? []).map((tech) =>
      typeof tech.name === "string" ? tech.name : tech.name.en,
    ),
  };
}

export async function fetchPosts(
  page = 1,
  perPage = 12,
  tag?: string,
): Promise<PaginatedPosts | null> {
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
  });
  if (tag) {
    params.set("tag", tag);
  }

  const result = await apiFetchPaginated<PostApi[]>(`/posts?${params.toString()}`);

  if (!result) return null;

  return {
    data: result.data.map(mapBlogPost),
    meta: result.meta,
  };
}

export async function fetchPostTags(): Promise<string[]> {
  const data = await apiFetch<string[]>("/posts/tags");
  return data ?? [];
}

export async function fetchPost(slug: string): Promise<BlogPost | null> {
  const data = await apiFetch<PostApi>(`/posts/${slug}`);
  return data ? mapBlogPost(data) : null;
}

export async function fetchLegalPages(): Promise<LegalPage[] | null> {
  const data = await apiFetch<LegalPageApi[]>("/legal-pages");
  return data?.map(mapLegalPage) ?? null;
}

export async function fetchLegalPage(slug: string): Promise<LegalPage | null> {
  const data = await apiFetch<LegalPageApi>(`/legal-pages/${slug}`);
  return data ? mapLegalPage(data) : null;
}

/** Project list for sitemap and listing pages. */
export async function fetchProjectsList(): Promise<ProjectListItem[] | null> {
  const data = await apiFetch<ProjectApiItem[]>("/projects");
  return data?.map(mapProjectListItem) ?? null;
}

/** Service list for sitemap and internal linking. */
export async function fetchServicesList(): Promise<ServiceDetail[] | null> {
  const data = await apiFetch<ServiceApi[]>("/services");
  return data?.map(mapServiceDetail) ?? null;
}

function mapServiceDetail(api: ServiceApi): ServiceDetail {
  const description = api.description ?? { en: "", ar: "" };
  const shortDescription = api.short_description ?? description;

  return {
    id: api.id,
    slug: api.slug,
    title: api.title,
    description: shortDescription,
    short_description: shortDescription,
    full_description: description,
    icon: api.icon ?? null,
    image_url: resolveImageUrl(api.image),
    is_featured: api.is_featured ?? false,
  };
}

export async function fetchService(slug: string): Promise<ServiceDetail | null> {
  const data = await apiFetch<ServiceApi>(`/services/${slug}`);
  return data ? mapServiceDetail(data) : null;
}

export async function fetchProject(slug: string): Promise<ProjectDetail | null> {
  const data = await apiFetch<ProjectApiItem>(`/projects/${slug}`);
  return data ? mapProjectDetail(data) : null;
}

export async function fetchNavSections(): Promise<NavSection[]> {
  const sections = await apiFetch<SectionApi[]>("/sections");
  return mapSections(sections);
}

export async function fetchSocialLinksRaw(): Promise<SocialLinkApi[] | null> {
  return apiFetch<SocialLinkApi[]>("/social-links");
}

export async function fetchSettings(
  _locale?: Locale,
): Promise<SiteSettings | null> {
  const [site, seo, socialLinks] = await Promise.all([
    fetchSiteSettingsRaw(),
    fetchSeoRaw(),
    fetchSocialLinksRaw(),
  ]);

  return mapSiteSettings(site, seo, socialLinks);
}

/**
 * Fetches all page content in parallel for server rendering.
 */
export async function fetchAllPageContent(
  _locale: Locale = "en",
): Promise<Partial<PageContent>> {
  const [
    site,
    seo,
    socialLinks,
    sections,
    services,
    technologies,
    industries,
    projects,
    clients,
    processSteps,
    whyChooseItems,
    marketingServices,
    faqs,
  ] = await Promise.all([
    fetchSiteSettingsRaw(),
    fetchSeoRaw(),
    fetchSocialLinksRaw(),
    apiFetch<SectionApi[]>("/sections"),
    apiFetch<ServiceApi[]>("/services"),
    apiFetch<TechnologyApi[]>("/technologies"),
    apiFetch<IndustryApi[]>("/industries"),
    apiFetch<ProjectApi[]>("/projects"),
    apiFetch<ClientApi[]>("/clients"),
    apiFetch<ProcessStepApi[]>("/process-steps"),
    apiFetch<WhyChooseItemApi[]>("/why-choose-us"),
    apiFetch<MarketingServiceApi[]>("/marketing-services"),
    apiFetch<FaqApi[]>("/faqs"),
  ]);

  return assemblePageContent({
    site,
    seo,
    socialLinks,
    sections,
    services,
    technologies,
    industries,
    projects,
    clients,
    processSteps,
    whyChooseItems,
    marketingServices,
    faqs,
  });
}

/**
 * Submits contact form to Laravel API (client-side).
 */
export async function submitContactForm(
  payload: ContactFormPayload,
): Promise<ContactFormResponse> {
  try {
    const body: Record<string, string | undefined> = {
      name: payload.name,
      email: payload.email,
      phone: payload.phone,
      company_name: payload.company_name,
      service_interest: payload.service_interest,
      budget_range: payload.budget_range,
      message: payload.message,
    };

    if (payload.turnstile_token) {
      body.turnstile_token = payload.turnstile_token;
    }

    const response = await fetch(`${getApiBaseUrl()}/contact`, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    const json = (await response.json()) as
      | { message?: string; errors?: Record<string, string[]> }
      | ContactFormResponse;

    if (!response.ok) {
      const rawMessage =
        typeof json === "object" && "message" in json && json.message
          ? json.message
          : "Something went wrong.";
      const errorMessage =
        typeof rawMessage === "string" ? rawMessage : rawMessage.en ?? "Something went wrong.";
      return {
        success: false,
        message: {
          en: errorMessage,
          ar: "حدث خطأ أثناء إرسال الرسالة.",
        },
      };
    }

    const successRaw =
      typeof json === "object" && "message" in json && json.message
        ? json.message
        : "Your message has been sent successfully.";
    const successMessage =
      typeof successRaw === "string"
        ? successRaw
        : successRaw.en ?? "Your message has been sent successfully.";

    return {
      success: true,
      message: {
        en: successMessage,
        ar: "تم إرسال رسالتك بنجاح. سنتواصل معك قريباً.",
      },
    };
  } catch {
    return {
      success: false,
      message: {
        en: "Unable to connect. Please try again.",
        ar: "تعذر الاتصال. يرجى المحاولة مرة أخرى.",
      },
    };
  }
}

export { resolveImageUrl } from "./utils";
export type { SeoApi };
