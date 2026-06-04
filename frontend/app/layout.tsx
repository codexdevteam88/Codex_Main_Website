import { AppProviders } from "@/components/providers/AppProviders";

import { JsonLd } from "@/components/seo/JsonLd";

import type { Metadata } from "next";

import { Cairo, Poppins } from "next/font/google";

import { fetchSeo, fetchSettings } from "@/lib/api";

import { buildPageMetadata } from "@/lib/seo/metadata";
import { getRequestLocale } from "@/lib/seo/request-locale";

import "./globals.css";



const poppins = Poppins({

  subsets: ["latin"],

  weight: ["300", "400", "500", "600", "700"],

  variable: "--font-poppins",

  display: "swap",

});



const cairo = Cairo({

  subsets: ["arabic", "latin"],

  weight: ["300", "400", "500", "600", "700"],

  variable: "--font-cairo",

  display: "swap",

});



export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const [settings, seo] = await Promise.all([fetchSettings(), fetchSeo()]);

  return buildPageMetadata({
    locale,
    settings,
    seo,
  });
}



export default async function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {

  const locale = await getRequestLocale();
  const seo = await fetchSeo();
  const settings = await fetchSettings();
  const structuredData = seo?.structured_data;

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${poppins.variable} ${cairo.variable} font-sans antialiased`}
      >
        {structuredData ? <JsonLd data={structuredData} /> : null}
        <AppProviders
          defaultLocale={locale}
          integrations={settings?.integrations ?? null}
        >
          {children}
        </AppProviders>
      </body>
    </html>
  );

}

