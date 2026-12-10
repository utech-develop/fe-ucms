import type { MetadataRoute } from "next";

import { getServerEnv } from "@/shared/config/env.server";
import { getSiteUrl } from "@/shared/config/site-url.server";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  const site = getSiteUrl();
  // Only production is indexed; dev and staging stay out of search results.
  if (getServerEnv().APP_ENV !== "production") {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/account", "/en/account", "/api"] },
    sitemap: new URL("/sitemap.xml", site).toString(),
  };
}
