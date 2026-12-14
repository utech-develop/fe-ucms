import "server-only";

import { destinations, operators, posts, tours, type MockTour } from "@/mock-data/catalog";

import { bookableDepartures } from "@/shared/utils/tour-pricing";

import type { HomeData, HomeTour } from "../types/home";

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

/** Public content, read on the server for search engines from the mock catalogue (`src/mock-data`). */
export const homeServerApi = {
  async directory() {
    return {
      destinations: destinations.map((d) => ({ ...d, tourCount: countTours((t) => t.destinationId === d.id) })),
      operators: operators.map((o) => ({ ...o, tourCount: countTours((t) => t.operatorId === o.id) })),
      posts: posts
        .map((post) => ({ ...post, destinationName: destinations.find((d) => d.id === post.destinationId)?.name }))
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)),
    };
  },
  async related(field: "operatorId" | "destinationId", id: string) {
    return tours.filter((t) => t[field] === id).map(toHomeTour);
  },
  async load(): Promise<HomeData> {
    const upcoming = tours
      .map(toHomeTour)
      .filter((tour) => tour.nextDeparture)
      .sort((a, b) => a.nextDeparture!.date.localeCompare(b.nextDeparture!.date));
    return {
      // Most booked first.
      destinations: destinations.map((destination) => ({
        ...destination,
        tourCount: countTours((tour) => tour.destinationId === destination.id),
      })),
      upcoming: { items: upcoming.slice(0, 6), total: tours.length },
      // Newest first.
      posts: [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt)).slice(0, 3),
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
