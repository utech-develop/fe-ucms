import "server-only";
import { tours, operators } from "@/mock-data/catalog";
import { todayIso } from "@/shared/utils/format";
import { MAX_GUESTS, MIN_DAYS_BEFORE_DEPARTURE, departureRates } from "@/shared/utils/tour-pricing";
export async function reservationSelection(params: Record<string, string | string[] | undefined>) {
  const tour = tours.find((t) => t.id === params.tourId);
  const date = params.departureDate;
  const adults = Number(params.adults),
    children = Number(params.children);
  if (!tour || typeof date !== "string" || typeof params.children !== "string" || typeof params.adults !== "string")
    return null;
  const departure = tour.departures.find((d) => d.date === date);
  if (
    !departure ||
    date < todayIso(MIN_DAYS_BEFORE_DEPARTURE) ||
    !Number.isInteger(adults) ||
    adults < 1 ||
    !Number.isInteger(children) ||
    children < 0 ||
    adults + children > Math.min(MAX_GUESTS, departure.seatsLeft)
  )
    return null;
  const operator = operators.find((o) => o.id === tour.operatorId)!;
  return {
    tourId: tour.id,
    name: tour.name,
    destinationId: tour.destinationId,
    operator: operator.name,
    departureDate: date,
    adults,
    children,
    ...departureRates(tour, date),
  };
}
export type Selection = NonNullable<Awaited<ReturnType<typeof reservationSelection>>>;
