import { HomePageClient } from "@/components/HomePageClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { fetchAllPageContent, fetchBlogSettings, fetchSeo } from "@/lib/api";
import { buildServiceListSchema } from "@/lib/seo/structured-data";

/**
 * Server-rendered home page fetching all CMS content from Laravel API.
 */
export default async function HomePage() {
  const [content, seo, blogSettings] = await Promise.all([
    fetchAllPageContent("en"),
    fetchSeo(),
    fetchBlogSettings(),
  ]);

  const serviceSchemas = buildServiceListSchema(
    content.services?.items ?? null,
    seo?.canonical_url,
  );

  const showBlogLink = blogSettings?.show_in_header ?? false;

  return (
    <>
      {serviceSchemas.map((schema, index) => (
        <JsonLd key={`service-schema-${index}`} data={schema} />
      ))}
      <HomePageClient content={content} showBlogLink={showBlogLink} />
    </>
  );
}
