/** Data shown on the home page. Only the fields the page uses. */

export type HomeDestination = { id: string; name: string; area: string; tourCount: number };

export type HomeDeparture = { date: string; seatsLeft: number };

export type HomeTour = {
  id: string;
  name: string;
  destinationId: string;
  category: string;
  durationDays: number;
  departureFrom: string;
  operatorName: string;
  pricePerAdult: number;
  nextDeparture: HomeDeparture | null;
};

export type HomePost = {
  id: string;
  title: string;
  destinationId: string;
  category: string;
  publishedAt: string;
  readingMinutes: number;
  summary: string;
};

/** A destination on its directory page and detail page. `id` is the URL code (the backend slug). */
export type DirectoryDestination = HomeDestination & { intro: string };

/** A guide article. `category` and `destinationId` are empty when the article has none. */
export type Guide = HomePost & { destinationName?: string; paragraphs: string[] };

export type HomeOperator = {
  id: string;
  name: string;
  shortName: string;
  city: string;
  brandColor: string;
  tourCount: number;
  licenceVerified: boolean;
};

/** A section whose request failed is `null`: the page still renders the others. */
export type HomeData = {
  destinations: HomeDestination[] | null;
  upcoming: { items: HomeTour[]; total: number } | null;
  posts: HomePost[] | null;
  operators: HomeOperator[] | null;
};

export const HOME_DURATIONS = [
  { value: "1", label: "durationDay" },
  { value: "2-3", label: "durationShort" },
  { value: "4", label: "durationLong" },
] as const;

/** `count` months starting with the one `today` (YYYY-MM-DD) is in. */
export function upcomingMonths(today: string, count = 6): { value: string; month: number; year: number }[] {
  const [year, month] = today.split("-").map(Number);
  return Array.from({ length: count }, (_, index) => {
    const total = month - 1 + index;
    const y = year + Math.floor(total / 12);
    const m = (total % 12) + 1;
    return { value: `${y}-${String(m).padStart(2, "0")}`, month: m, year: y };
  });
}

/** `2026-12-10` → weekday 0–6 (Sunday = 0) and `10/12`. Calendar date, no time zone shift. */
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export function departureDay(date: string): { weekday: Weekday; date: string } {
  const [y, m, d] = date.split("-").map(Number);
  return {
    weekday: new Date(Date.UTC(y, m - 1, d)).getUTCDay() as Weekday,
    date: `${String(d).padStart(2, "0")}/${String(m).padStart(2, "0")}`,
  };
}
