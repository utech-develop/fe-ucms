import "server-only";

import { destinations, operators, posts, tours, type MockTour } from "@/mock-data/catalog";

import type { HomeData, HomeTour } from "../types/home";

/** First departure that still has seats. Static on purpose: the sample data does not depend on today's date. */
function nextDeparture(tour: MockTour) {
  return tour.departures.find((departure) => departure.seatsLeft > 0) ?? null;
}

function toHomeTour(tour: MockTour): HomeTour {
  return {
    id: tour.id,
    name: tour.name,
    destinationId: tour.destinationId,
    category: tour.category,
    durationDays: tour.durationDays,
    departureFrom: tour.departureFrom,
    operatorName: operators.find((operator) => operator.id === tour.operatorId)?.name ?? "",
    pricePerAdult: tour.pricePerAdult,
    nextDeparture: nextDeparture(tour),
  };
}

function countTours(match: (tour: MockTour) => boolean): number {
  return tours.filter(match).length;
}

/** Public content, read on the server for search engines from the mock catalogue (`src/mock-data`). */
export const homeServerApi = {
  async directory() {
    return {
      destinations: destinations.map((d) => ({ ...d, tourCount: countTours((t) => t.destinationId === d.id) })),
      operators: operators.map((o) => ({ ...o, tourCount: countTours((t) => t.operatorId === o.id) })),
      posts: [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    };
  },
  async related(field: "operatorId" | "destinationId", id: string) {
    return tours.filter((t) => t[field] === id).map(toHomeTour);
  },
  async load(): Promise<HomeData> {
    const upcoming = [...tours].sort(
      (a, b) => Date.parse(nextDeparture(a)?.date ?? "9999-12-31") - Date.parse(nextDeparture(b)?.date ?? "9999-12-31"),
    );
    return {
      // Most booked first.
      destinations: destinations.slice(0, 6).map((destination) => ({
        ...destination,
        tourCount: countTours((tour) => tour.destinationId === destination.id),
      })),
      upcoming: { items: upcoming.slice(0, 6).map(toHomeTour), total: tours.length },
      // Newest first.
      posts: [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3),
      // Only operators whose travel licence was verified are listed.
      operators: operators.slice(0, 4).map((operator) => ({
        ...operator,
        tourCount: countTours((tour) => tour.operatorId === operator.id),
      })),
    };
  },
};
