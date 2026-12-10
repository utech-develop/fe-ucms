import type { MetadataRoute } from "next";

import { getSiteUrl } from "@/shared/config/site-url.server";
import { localizePath, routing } from "@/shared/i18n/routing";

export const dynamic = "force-dynamic";

/** Public pages. Add each new public route here (and destination/tour detail URLs when they exist). */
const PUBLIC_PATHS = ["/", "/tours", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  const site = getSiteUrl();
  return PUBLIC_PATHS.map((path) => ({
    url: new URL(localizePath(path, routing.defaultLocale), site).toString(),
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((locale) => [locale, new URL(localizePath(path, locale), site).toString()]),
      ),
    },
  }));
}
