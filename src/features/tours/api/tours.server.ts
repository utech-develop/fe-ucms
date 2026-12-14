import "server-only";

import { destinations, operators, tours as mockTours, type MockTour } from "@/mock-data/catalog";
import { paginate } from "@/shared/api/paginate";
import type { ListParams, Page } from "@/shared/api/types";

import { TOUR_FILTER_DEFAULTS, tourFilterQuery, type Tour, type TourFilters } from "../types/tour";

/** Lower case without Vietnamese diacritics, so "da lat" finds "Đà Lạt". */
function normalize(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/đ/gi, "d")
    .toLowerCase();
}

const SORT_VALUES: Record<string, (tour: MockTour) => number> = {
  pricePerAdult: (tour) => tour.pricePerAdult,
  durationDays: (tour) => tour.durationDays,
};

function toTour(tour: MockTour, month: string): Tour {
  const departure = tour.departures
    .filter((d) => d.seatsLeft > 0 && d.date.startsWith(month))
    .sort((a, b) => a.date.localeCompare(b.date))[0];
  return {
    ...tour,
    destination: destinations.find((d) => d.id === tour.destinationId)?.name ?? tour.destination,
    operator: operators.find((o) => o.id === tour.operatorId),
    departure,
  };
}

/**
 * Public list, read on the server so search engines get the tours in the
 * HTML. Filters, sorts and pages the mock catalogue (`src/mock-data`).
 */
export const toursServerApi = {
  async ids() {
    return mockTours.map((tour) => tour.id);
  },
  async detail(id: string) {
    const tour = mockTours.find((item) => item.id === id);
    if (!tour) return null;
    return {
      ...tour,
      destination: destinations.find((d) => d.id === tour.destinationId)?.name ?? tour.destination,
      operator: operators.find((o) => o.id === tour.operatorId),
    };
  },
  async filterOptions() {
    const months = mockTours.flatMap((tour) =>
      tour.departures.filter((d) => d.seatsLeft > 0).map((d) => d.date.slice(0, 7)),
    );
    return { destinations, months: [...new Set(months)].sort() };
  },
  async list(params: ListParams<TourFilters>): Promise<Page<Tour>> {
    const filters = tourFilterQuery(params.filters ?? TOUR_FILTER_DEFAULTS);
    const keyword = normalize(filters.keyword.trim());

    let rows = mockTours;
    if (keyword) rows = rows.filter((tour) => normalize(`${tour.name} ${tour.destination}`).includes(keyword));
    if (filters.destination) rows = rows.filter((tour) => tour.destinationId === filters.destination);
    if (filters.month) {
      const month = filters.month;
      rows = rows.filter((tour) => tour.departures.some((d) => d.seatsLeft > 0 && d.date.startsWith(month)));
    }
    if ("minDays" in filters && filters.minDays) {
      const minDays = filters.minDays;
      rows = rows.filter((tour) => tour.durationDays >= minDays);
    }
    if ("maxDays" in filters && filters.maxDays) {
      const maxDays = filters.maxDays;
      rows = rows.filter((tour) => tour.durationDays <= maxDays);
    }

    const sortValue = params.sort && SORT_VALUES[params.sort.field];
    if (sortValue) {
      const factor = params.sort?.direction === "desc" ? -1 : 1;
      rows = [...rows].sort((a, b) => (sortValue(a) - sortValue(b)) * factor);
    }

    if (filters.price === "low") rows = rows.filter((tour) => tour.pricePerAdult < 3_000_000);
    if (filters.price === "mid")
      rows = rows.filter((tour) => tour.pricePerAdult >= 3_000_000 && tour.pricePerAdult <= 4_000_000);
    if (filters.price === "high") rows = rows.filter((tour) => tour.pricePerAdult > 4_000_000);
    const items = rows.map((tour) => toTour(tour, filters.month));
    if (!sortValue) items.sort((a, b) => (a.departure?.date ?? "9999").localeCompare(b.departure?.date ?? "9999"));
    return paginate(items, params.page, params.size);
  },
};
