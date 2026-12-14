import type { ListParams, SortState } from "@/shared/api/types";

export type Tour = {
  id: string;
  name: string;
  destination: string;
  durationDays: number;
  pricePerAdult: number;
  destinationId: string;
  category: string;
  departureFrom: string;
  transport?: string;
  operator?: { name: string; shortName: string; brandColor: string };
  departure?: { date: string; seatsLeft: number };
};

/**
 * Filters kept in the URL. Empty string = not filtered. `destination`,
 * `month` and `duration` come from the home page search.
 */
export type TourFilters = { keyword: string; destination: string; month: string; duration: string; price: string };

export const TOUR_FILTER_DEFAULTS: TourFilters = { keyword: "", destination: "", month: "", duration: "", price: "" };

/** Trip length choices (`?duration=2-3`) → day range sent to the backend. */
export const TOUR_DURATIONS = {
  "1": { minDays: 1, maxDays: 1 },
  "2-3": { minDays: 2, maxDays: 3 },
  "4": { minDays: 4, maxDays: undefined },
} as const;
export type TourDuration = keyof typeof TOUR_DURATIONS;
export const TOUR_PAGE_SIZE = 6;

/**
 * Sort choices offered to travellers: URL value (`?sort=pricePerAdult.asc`)
 * → message key in `tours.sort` (message keys cannot contain dots).
 */
export const TOUR_SORT_LABELS = {
  "pricePerAdult.asc": "priceAsc",
  "pricePerAdult.desc": "priceDesc",
  "durationDays.asc": "durationAsc",
  "durationDays.desc": "durationDesc",
} as const;
export type TourSortOption = keyof typeof TOUR_SORT_LABELS;
export const TOUR_SORT_OPTIONS = Object.keys(TOUR_SORT_LABELS) as TourSortOption[];

type SearchParams = Record<string, string | string[] | undefined>;

function first(value: string | string[] | undefined): string {
  return (Array.isArray(value) ? value[0] : value)?.trim() ?? "";
}

function isDuration(value: string): value is TourDuration {
  return Object.hasOwn(TOUR_DURATIONS, value);
}

function isSortOption(value: string): value is TourSortOption {
  return (TOUR_SORT_OPTIONS as readonly string[]).includes(value);
}

/**
 * Reads the list state from the page's search params. Same URL format as
 * `useListUrlState`, but parsed on the server so the list is rendered there.
 */
export function parseTourListParams(searchParams: SearchParams): ListParams<TourFilters> & { sortOption: string } {
  const page = Number(first(searchParams.page));
  const sortOption = first(searchParams.sort);
  let sort: SortState | undefined;
  if (isSortOption(sortOption)) {
    const [field, direction] = sortOption.split(".") as [string, "asc" | "desc"];
    sort = { field, direction };
  }
  return {
    page: Number.isInteger(page) && page > 0 ? page : 1,
    size: TOUR_PAGE_SIZE,
    sort,
    sortOption: sort ? sortOption : "",
    filters: {
      price: ["low", "mid", "high"].includes(first(searchParams.price)) ? first(searchParams.price) : "",
      keyword: first(searchParams.keyword).slice(0, 100),
      destination: /^[a-z0-9-]{1,40}$/.test(first(searchParams.destination)) ? first(searchParams.destination) : "",
      month: /^\d{4}-(0[1-9]|1[0-2])$/.test(first(searchParams.month)) ? first(searchParams.month) : "",
      duration: isDuration(first(searchParams.duration)) ? first(searchParams.duration) : "",
    },
  };
}

/** Backend query for the filters: the trip length becomes a day range. */
export function tourFilterQuery({ duration, ...filters }: TourFilters) {
  return { ...filters, ...(isDuration(duration) ? TOUR_DURATIONS[duration] : {}) };
}

/** Query string for a link to another page of the same list. */
export function tourListQuery(params: TourFilters & { sortOption: string; page: number }): Record<string, string> {
  const query: Record<string, string> = {};
  for (const key of ["keyword", "destination", "month", "duration", "price"] as const) {
    if (params[key]) query[key] = params[key];
  }
  if (params.sortOption) query.sort = params.sortOption;
  if (params.page > 1) query.page = String(params.page);
  return query;
}
