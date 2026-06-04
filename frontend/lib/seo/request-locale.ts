/**
 * Resolves SSR locale from middleware x-locale header.
 */

import type { Locale } from "@/lib/types";
import { headers } from "next/headers";

/**
 * Returns request locale set by middleware (?lang=ar → ar, else en).
 */
export async function getRequestLocale(): Promise<Locale> {
  const headersList = await headers();
  const locale = headersList.get("x-locale");
  if (locale === "ar" || locale === "en") {
    return locale;
  }
  return "en";
}
