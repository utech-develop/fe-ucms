import "server-only";

import { destinations, operators, tours as mockTours, type MockTour } from "@/mock-data/catalog";
import { bookableDepartures } from "@/shared/utils/tour-pricing";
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

const SORT_VALUES: Record<string, (tour: Tour) => number> = {
  pricePerAdult: (tour) => tour.pricePerAdult,
  durationDays: (tour) => tour.durationDays,
};

function matchesPrice(amount: number, price: string) {
  if (price === "low") return amount < 3_000_000;
  if (price === "mid") return amount >= 3_000_000 && amount <= 4_000_000;
  if (price === "high") return amount > 4_000_000;
  return true;
}

function toTour(tour: MockTour, month: string, price: string): Tour {
  const departure = bookableDepartures(tour.departures).find(
    (d) => d.date.startsWith(month) && matchesPrice(d.pricePerAdult ?? tour.pricePerAdult, price),
  );
  return {
    ...tour,
    destination: destinations.find((d) => d.id === tour.destinationId)?.name ?? tour.destination,
    operator: operators.find((o) => o.id === tour.operatorId),
    departure,
    pricePerAdult: departure?.pricePerAdult ?? tour.pricePerAdult,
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
    const months = mockTours.flatMap((tour) => bookableDepartures(tour.departures).map((d) => d.date.slice(0, 7)));
    return { destinations, months: [...new Set(months)].sort() };
  },
  async list(params: ListParams<TourFilters>): Promise<Page<Tour>> {
    const filters = tourFilterQuery(params.filters ?? TOUR_FILTER_DEFAULTS);
    const keyword = normalize(filters.keyword.trim());

    let rows = mockTours.map((tour) => toTour(tour, filters.month, filters.price));
    if (keyword) rows = rows.filter((tour) => normalize(`${tour.name} ${tour.destination}`).includes(keyword));
    if (filters.destination) rows = rows.filter((tour) => tour.destinationId === filters.destination);
    if (filters.month || filters.price) rows = rows.filter((tour) => tour.departure);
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

    if (!sortValue) rows.sort((a, b) => (a.departure?.date ?? "9999").localeCompare(b.departure?.date ?? "9999"));
    return paginate(rows, params.page, params.size);
  },
};
