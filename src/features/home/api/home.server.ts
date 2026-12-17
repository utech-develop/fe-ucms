import "server-only";

import { cache } from "react";

import { operators, tours, type MockTour } from "@/mock-data/catalog";

import { isApiError } from "@/shared/api/api-error";
import { byDestinationOrder, travelApi, type DestinationDto, type GuideDto } from "@/shared/api/travel.server";
import { bookableDepartures } from "@/shared/utils/tour-pricing";

import type { DirectoryDestination, Guide, HomeData, HomeTour } from "../types/home";

/**
 * Destinations and guides come only from the backend (ADR 0013): no sample data stands
 * behind them. Tours, operators and the tour counts stay on `src/mock-data` until the
 * backend has those endpoints.
 */
type DestinationBase = Omit<DirectoryDestination, "tourCount">;

function toHomeTour(tour: MockTour): HomeTour {
  const nextDeparture = bookableDepartures(tour.departures)[0] ?? null;
  return {
    id: tour.id,
    name: tour.name,
    destinationId: tour.destinationId,
    category: tour.category,
    durationDays: tour.durationDays,
    departureFrom: tour.departureFrom,
    operatorName: operators.find((operator) => operator.id === tour.operatorId)?.name ?? "",
    pricePerAdult: nextDeparture?.pricePerAdult ?? tour.pricePerAdult,
    nextDeparture,
  };
}

function countTours(match: (tour: MockTour) => boolean): number {
  return tours.filter(match).length;
}

function withTourCount(destination: DestinationBase): DirectoryDestination {
  return { ...destination, tourCount: countTours((tour) => tour.destinationId === destination.id) };
}

/** A missing record is `null`; any other failure is thrown to the error page. */
async function orNull<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    if (isApiError(error) && error.isNotFound) return null;
    throw error;
  }
}

/** A section whose request failed is `null`, so the home page still renders the others. */
async function section<T>(load: () => Promise<T>): Promise<T | null> {
  try {
    return await load();
  } catch (error) {
    console.error("[home] section failed:", isApiError(error) ? `${error.status} ${error.code}` : "unexpected error");
    return null;
  }
}

// ---- Destinations ----

function fromDestinationDto(dto: DestinationDto): DestinationBase {
  return { id: dto.slug, name: dto.name, intro: dto.intro ?? "", area: dto.province ?? dto.region ?? "" };
}

async function loadDestinations(): Promise<DestinationBase[]> {
  const rows = await travelApi.destinations.list();
  return [...rows].sort(byDestinationOrder).map(fromDestinationDto);
}

/** Cached for the request: the page and `generateMetadata` both ask for the same record. */
const loadDestination = cache(async (slug: string): Promise<DestinationBase | null> =>
  orNull(async () => fromDestinationDto(await travelApi.destinations.get(slug))),
);

// ---- Guides ----

const WORDS_PER_MINUTE = 200;

/** The article body is plain text: one paragraph per line, rendered as text and never as HTML. */
function splitParagraphs(content: string): string[] {
  return content
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function fromGuideDto(dto: GuideDto): Guide {
  const paragraphs = splitParagraphs(dto.content ?? "");
  const words = paragraphs.join(" ").split(/\s+/).filter(Boolean).length;
  return {
    id: dto.slug,
    title: dto.title,
    destinationId: dto.destinationSlug ?? "",
    destinationName: dto.destinationName ?? undefined,
    category: dto.categoryName ?? "",
    publishedAt: dto.publishedAt ?? "",
    readingMinutes: dto.readingMinutes ?? Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
    summary: dto.summary ?? paragraphs[0] ?? "",
    paragraphs,
  };
}

const time = (value: string) => Date.parse(value) || 0;
const newestFirst = (a: Guide, b: Guide) => time(b.publishedAt) - time(a.publishedAt);

async function loadGuides(): Promise<Guide[]> {
  return (await travelApi.guides.list()).map(fromGuideDto).sort(newestFirst);
}

const loadGuide = cache(async (slug: string): Promise<Guide | null> =>
  orNull(async () => fromGuideDto(await travelApi.guides.get(slug))),
);

/** Public content, read on the server for search engines. */
export const homeServerApi = {
  async destinations(): Promise<DirectoryDestination[]> {
    return (await loadDestinations()).map(withTourCount);
  },
  async destination(id: string): Promise<DirectoryDestination | null> {
    const destination = await loadDestination(id);
    return destination ? withTourCount(destination) : null;
  },
  guides: loadGuides,
  guide: loadGuide,
  async operators() {
    return operators.map((o) => ({ ...o, tourCount: countTours((t) => t.operatorId === o.id) }));
  },
  /** Everything the sitemap lists. */
  async directory() {
    const [destinations, posts] = await Promise.all([homeServerApi.destinations(), loadGuides()]);
    return { destinations, operators: await homeServerApi.operators(), posts };
  },
  async related(field: "operatorId" | "destinationId", id: string) {
    return tours.filter((t) => t[field] === id).map(toHomeTour);
  },
  async load(): Promise<HomeData> {
    const [destinations, posts] = await Promise.all([section(homeServerApi.destinations), section(loadGuides)]);
    const upcoming = tours
      .map(toHomeTour)
      .filter((tour) => tour.nextDeparture)
      .sort((a, b) => a.nextDeparture!.date.localeCompare(b.nextDeparture!.date));
    return {
      destinations,
      upcoming: { items: upcoming.slice(0, 6), total: tours.length },
      // Newest first.
      posts: posts?.slice(0, 3) ?? null,
      // Only operators whose travel licence was verified are listed.
      operators: operators
        .filter((operator) => operator.licenceVerified)
        .slice(0, 4)
        .map((operator) => ({
          ...operator,
          tourCount: countTours((tour) => tour.operatorId === operator.id),
        })),
    };
  },
};
