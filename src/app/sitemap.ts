import type { MetadataRoute } from "next";

import { homeServerApi } from "@/features/home";
import { toursServerApi } from "@/features/tours";
import { getSiteUrl } from "@/shared/config/site-url.server";
import { localizePath, routing } from "@/shared/i18n/routing";

export const dynamic = "force-dynamic";

/** Public pages. Add each new public route here (and destination/tour detail URLs when they exist). */
const PUBLIC_PATHS = [
  "/",
  "/tours",
  "/privacy",
  "/destinations",
  "/guides",
  "/operators",
  "/explore",
  "/explore/ranking",
  "/explore/character",
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl();
  const catalog = await homeServerApi.directory();
  const paths = [
    ...catalog.destinations.map((d) => "/destinations/" + d.id),
    ...catalog.posts.map((p) => "/guides/" + p.id),
    ...catalog.operators.map((o) => "/operators/" + o.id),
    ...PUBLIC_PATHS,
    ...(await toursServerApi.ids()).map((id) => "/tours/" + id),
  ];
  return paths.map((path) => ({
    url: new URL(localizePath(path, routing.defaultLocale), site).toString(),
    alternates: {
      languages: Object.fromEntries(
        routing.locales.map((locale) => [locale, new URL(localizePath(path, locale), site).toString()]),
      ),
    },
  }));
}
