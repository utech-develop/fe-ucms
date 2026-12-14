import { todayIso } from "./format";

export const MIN_DAYS_BEFORE_DEPARTURE = 3;
export const MAX_GUESTS = 20;

type TourRates = {
  pricePerAdult: number;
  pricePerChild: number;
  departures: { date: string; pricePerAdult?: number }[];
};

export function departureRates(tour: TourRates, date: string) {
  const adult = tour.departures.find((item) => item.date === date)?.pricePerAdult ?? tour.pricePerAdult;
  return { adult, child: Math.round((tour.pricePerChild * adult) / tour.pricePerAdult) };
}

export function bookableDepartures<T extends { date: string; seatsLeft: number }>(
  departures: T[],
  earliest = todayIso(MIN_DAYS_BEFORE_DEPARTURE),
) {
  return departures
    .filter((departure) => departure.seatsLeft > 0 && departure.date >= earliest)
    .sort((a, b) => a.date.localeCompare(b.date));
}
