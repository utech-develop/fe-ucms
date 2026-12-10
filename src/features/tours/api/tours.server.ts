import "server-only";

import { tours as mockTours, type MockTour } from "@/mock-data/catalog";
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

function toTour({ id, name, destination, durationDays, pricePerAdult, summary }: MockTour): Tour {
  return { id, name, destination, durationDays, pricePerAdult, summary };
}

/**
 * Public list, read on the server so search engines get the tours in the
 * HTML. Filters, sorts and pages the mock catalogue (`src/mock-data`).
 */
export const toursServerApi = {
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

    return paginate(rows.map(toTour), params.page, params.size);
  },
};
