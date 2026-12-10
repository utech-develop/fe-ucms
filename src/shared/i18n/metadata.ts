import type { Metadata } from "next";

import { localizePath, routing } from "./routing";

/**
 * Canonical URL and language versions of one public page. Every indexable
 * page sets its own: a canonical inherited from the layout would point all
 * pages at the home page.
 */
export function localizedAlternates(pathname: string, locale: string): NonNullable<Metadata["alternates"]> {
  return {
    canonical: localizePath(pathname, locale),
    languages: {
      ...Object.fromEntries(routing.locales.map((item) => [item, localizePath(pathname, item)])),
      "x-default": localizePath(pathname, routing.defaultLocale),
    },
  };
}
