/**
 * TypeScript interfaces for all Laravel CMS API responses.
 * Shapes mirror expected backend payloads with bilingual fields.
 */

export type Locale = "en" | "ar";

export interface LocalizedString {
  en: string;
  ar: string;
}

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface SeoRobots {
  index: boolean;
  follow: boolean;
}

export interface SeoMeta {
  title: LocalizedString;
  description: LocalizedString;
  keywords: LocalizedString;
  og_image?: string | null;
  canonical_url?: string | null;
  twitter_handle?: string | null;
  structured_data?: Record<string, unknown> | null;
  robots?: SeoRobots;
  google_site_verification?: string | null;
}

/** Third-party integrations from site settings (GA, GTM, Turnstile). */
export interface SiteIntegrations {
  ga_measurement_id: string | null;
  gtm_id: string | null;
  turnstile_site_key: string | null;
  turnstile_enabled: boolean;
  live_chat_script: string | null;
}

export interface LegalPage {
  id: number;
  slug: string;
  title: LocalizedString;
  content: LocalizedString;
  updated_at: string | null;
}

export interface ProjectListItem {
  id: number;
  slug: string;
  title: LocalizedString;
  short_description: LocalizedString;
  featured_image: string | null;
  is_featured: boolean;
}

export interface SiteSettings {
  site_name: LocalizedString;
  logo_url: string | null;
  logo_dark_url: string | null;
  favicon_url: string | null;
  whatsapp_number: string;
  whatsapp_message: LocalizedString;
  email: string | null;
  phone: string | null;
  address: LocalizedString;
  social_links: SocialLink[];
  seo: SeoMeta;
  integrations: SiteIntegrations;
  footer_text: LocalizedString;
  copyright: LocalizedString;
  tagline: LocalizedString;
}

export interface SocialLink {
  platform: string;
  url: string;
  icon?: string | null;
}

export interface NavSection {
  id: string;
  slug: string;
  label: LocalizedString;
  order: number;
  is_visible: boolean;
}

export interface HeroStat {
  id: string | number;
  value: string;
  label: LocalizedString;
  icon?: string | null;
}

export interface HeroContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  cta_primary: LocalizedString;
  cta_primary_url: string;
  cta_secondary: LocalizedString;
  cta_secondary_url: string;
  image_url: string | null;
  stats: HeroStat[];
}

export interface AboutFeature {
  id: string | number;
  title: LocalizedString;
  description: LocalizedString;
  icon?: string | null;
}

export interface AboutContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  image_url: string | null;
  features: AboutFeature[];
  cta_text: LocalizedString;
  cta_url: string;
  mission?: LocalizedString;
  vision?: LocalizedString;
}

export interface ServiceItem {
  id: string | number;
  slug?: string;
  title: LocalizedString;
  description: LocalizedString;
  icon?: string | null;
  image_url?: string | null;
  features: LocalizedString[];
}

export interface ServiceDetail {
  id: string | number;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  short_description: LocalizedString;
  full_description: LocalizedString;
  icon?: string | null;
  image_url?: string | null;
  is_featured?: boolean;
}

export interface ServicesContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  items: ServiceItem[];
}

export interface TechnologyItem {
  id: string | number;
  name: LocalizedString;
  category: LocalizedString;
  icon?: string | null;
  logo_url?: string | null;
}

export interface TechnologiesContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  items: TechnologyItem[];
}

export interface IndustryItem {
  id: string | number;
  title: LocalizedString;
  description: LocalizedString;
  icon?: string | null;
  image_url?: string | null;
}

export interface IndustriesContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  items: IndustryItem[];
}

export interface PortfolioItem {
  id: string | number;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  full_description?: LocalizedString;
  category: LocalizedString;
  image_url: string | null;
  gallery?: string[];
  project_url?: string | null;
  client_name?: string | null;
  completed_at?: string | null;
  is_featured?: boolean;
  technologies: string[];
}

export interface ProjectDetail extends PortfolioItem {
  full_description: LocalizedString;
  gallery: string[];
}

export interface PortfolioContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  items: PortfolioItem[];
}

export interface ClientItem {
  id: string | number;
  name: string;
  logo_url: string | null;
  website_url?: string | null;
}

export interface ClientsContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  items: ClientItem[];
}

export interface ProcessStep {
  id: string | number;
  step_number: number;
  title: LocalizedString;
  description: LocalizedString;
  icon?: string | null;
}

export interface ProcessContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  steps: ProcessStep[];
}

export interface WhyChooseUsItem {
  id: string | number;
  title: LocalizedString;
  description: LocalizedString;
  icon?: string | null;
}

export interface WhyChooseUsContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  items: WhyChooseUsItem[];
  image_url: string | null;
}

export interface DigitalMarketingFeature {
  id: string | number;
  title: LocalizedString;
  description: LocalizedString;
  icon?: string | null;
}

export interface DigitalMarketingContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  features: DigitalMarketingFeature[];
  cta_text: LocalizedString;
  cta_url: string;
  image_url: string | null;
}

export interface FaqItem {
  id: string | number;
  question: LocalizedString;
  answer: LocalizedString;
  order: number;
}

export interface FaqContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  items: FaqItem[];
}

export interface ContactInfo {
  email: string | null;
  phone: string | null;
  address: LocalizedString;
  working_hours: LocalizedString;
  map_embed_url?: string | null;
}

export interface ContactContent {
  badge: LocalizedString;
  title: LocalizedString;
  subtitle: LocalizedString;
  description: LocalizedString;
  form_title: LocalizedString;
  form_subtitle: LocalizedString;
  submit_button: LocalizedString;
  success_message: LocalizedString;
  error_message: LocalizedString;
  info: ContactInfo;
}

export interface ContactFormPayload {
  name: string;
  email: string;
  phone?: string;
  company_name?: string;
  service_interest?: string;
  budget_range?: string;
  message: string;
  locale: Locale;
  turnstile_token?: string;
}

export interface BlogPost {
  id: number;
  slug: string;
  title: LocalizedString;
  excerpt: LocalizedString;
  content?: LocalizedString;
  featured_image: string | null;
  og_image?: string | null;
  author_name: string | null;
  published_at: string | null;
  updated_at?: string | null;
  meta_title: LocalizedString;
  meta_description: LocalizedString;
  meta_keywords?: LocalizedString;
  focus_keyword?: LocalizedString;
  canonical_url?: string | null;
  robots?: SeoRobots;
  reading_time_minutes?: number | null;
  tags?: string[];
  sort_order?: number;
}

export interface BlogSettings {
  page_badge: LocalizedString;
  page_title: LocalizedString;
  page_subtitle: LocalizedString;
  page_description: LocalizedString;
  meta_title: LocalizedString;
  meta_description: LocalizedString;
  meta_keywords: LocalizedString;
  og_image: string | null;
  show_in_header: boolean;
  is_active: boolean;
}

export interface PaginatedMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface PaginatedPosts {
  data: BlogPost[];
  meta: PaginatedMeta;
}

export interface ContactFormResponse {
  success: boolean;
  message: LocalizedString;
}

export interface PageContent {
  settings: SiteSettings;
  sections: NavSection[];
  hero: HeroContent;
  about: AboutContent;
  services: ServicesContent;
  technologies: TechnologiesContent;
  industries: IndustriesContent;
  portfolio: PortfolioContent;
  clients: ClientsContent;
  process: ProcessContent;
  whyChooseUs: WhyChooseUsContent;
  digitalMarketing: DigitalMarketingContent;
  faq: FaqContent;
  contact: ContactContent;
}
