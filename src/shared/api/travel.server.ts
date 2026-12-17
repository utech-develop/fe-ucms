import "server-only";

import { z } from "zod";

import { backendGet, pathSegment } from "./http.server";

/**
 * Backend contract for "Du lịch và sự kiện (customer)", only the endpoints in use
 * (ADR 0013). Source: `/v3/api-docs/travel-customer`. Everything the UI does not
 * need to rely on is optional, so a backend that omits it does not break a page.
 */
const text = z.string().nullish();

const destinationSchema = z.object({
  id: z.number(),
  slug: z.string().min(1),
  name: z.string().min(1),
  region: text,
  province: text,
  intro: text,
  coverUrl: text,
  sortOrder: z.number().nullish(),
  status: text,
});

const guideSchema = z.object({
  id: z.number(),
  slug: z.string().min(1),
  title: z.string().min(1),
  summary: text,
  content: text,
  coverUrl: text,
  readingMinutes: z.number().nullish(),
  categorySlug: text,
  categoryName: text,
  destinationSlug: text,
  destinationName: text,
  publishedAt: text,
});

export type DestinationDto = z.infer<typeof destinationSchema>;
export type GuideDto = z.infer<typeof guideSchema>;

const UNSORTED = 9_999;

/** Display order of destinations: `sortOrder` first, records without one last, then by name. */
export function byDestinationOrder(a: DestinationDto, b: DestinationDto): number {
  return (a.sortOrder ?? UNSORTED) - (b.sortOrder ?? UNSORTED) || a.name.localeCompare(b.name, "vi");
}

export const travelApi = {
  destinations: {
    list: () => backendGet("/api/v1/destinations", z.array(destinationSchema)),
    get: (slug: string) => backendGet(`/api/v1/destinations/${pathSegment(slug)}`, destinationSchema),
  },
  guides: {
    list: () => backendGet("/api/v1/guides", z.array(guideSchema)),
    get: (slug: string) => backendGet(`/api/v1/guides/${pathSegment(slug)}`, guideSchema),
  },
};
