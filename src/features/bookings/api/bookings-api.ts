import { departureRates } from "@/shared/utils/tour-pricing";
import { createMockBookings } from "@/mock-data/bookings";
import { maskPhone, todayIso } from "@/shared/utils/format";
import { MIN_DAYS_BEFORE_DEPARTURE, MAX_GUESTS } from "@/shared/utils/tour-pricing";
import { operators, tours } from "@/mock-data/catalog";
import { ApiError } from "@/shared/api/api-error";
import { paginate } from "@/shared/api/paginate";
import type { ListParams, Page } from "@/shared/api/types";

import {
  BOOKING_SORTABLE_FIELDS,
  isEditable,
  type Booking,
  type BookingFilters,
  type BookingInput,
  type TourOption,
} from "../types/booking";

/**
 * Booking requests of the signed-in demo account, read from `src/mock-data`
 * and kept in browser memory: changes last until the page is reloaded.
 * Functions stay async and throw `ApiError`, like calls to a real API.
 */
let bookings: Booking[] = createMockBookings();
let sequence = 100;
// Guest requests never enter the signed-in demo account's list.
const guestRequests: Booking[] = [];
let lastBookingId: string | undefined;
export function receipt(booking: Booking) {
  const tour = tourFor(booking.tourId);
  const operator = operators.find((o) => o.id === tour.operatorId)!;
  const { code, tourName, departureDate, adults, children, totalPrice, status } = booking;
  return {
    code,
    tourName,
    departureDate,
    adults,
    children,
    totalPrice,
    status,
    progressStep: booking.progressStep ?? (status === "pending" ? 0 : status === "confirmed" ? 1 : 3),
    operator: operator.name,
    hotline: operator.hotline,
    contactPhone: maskPhone(booking.contactPhone),
  };
}
export function latestReceipt() {
  const booking = [...guestRequests, ...bookings].find((item) => item.id === lastBookingId);
  return booking ? receipt(booking) : null;
}
export type Receipt = ReturnType<typeof receipt>;

/** Short pause so loading states show up as they would with a network call. */
function settle<T>(value: T, ms = 150): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

function notFound(): ApiError {
  return new ApiError({ status: 404, code: "NOT_FOUND", message: "Booking not found" });
}

function locked(): ApiError {
  return new ApiError({ status: 409, code: "BOOKING_LOCKED", message: "Only pending bookings can change" });
}

function findEditable(id: string): Booking {
  const booking = bookings.find((item) => item.id === id);
  if (!booking) throw notFound();
  if (!isEditable(booking)) throw locked();
  return booking;
}

function tourFor(tourId: string) {
  const tour = tours.find((item) => item.id === tourId);
  if (!tour) throw new ApiError({ status: 422, code: "VALIDATION_ERROR", message: "Unknown tour" });
  return tour;
}

function validateDeparture(input: BookingInput) {
  const tour = tourFor(input.tourId);
  const departure = tour.departures.find((d) => d.date === input.departureDate);
  const size = input.adults + input.children;
  if (
    !departure ||
    departure.date < todayIso(MIN_DAYS_BEFORE_DEPARTURE) ||
    !Number.isInteger(input.adults) ||
    !Number.isInteger(input.children) ||
    input.adults < 1 ||
    input.children < 0 ||
    size > Math.min(MAX_GUESTS, departure.seatsLeft)
  )
    throw new ApiError({
      status: 422,
      code: "VALIDATION_ERROR",
      message: "Invalid departure",
      hasServerMessage: false,
    });
}

function details(input: BookingInput) {
  const tour = tourFor(input.tourId);
  const rates = departureRates(tour, input.departureDate);
  return {
    tourId: tour.id,
    tourName: tour.name,
    departureDate: input.departureDate,
    adults: input.adults,
    children: input.children,
    contactName: input.contactName,
    contactPhone: input.contactPhone,
    contactEmail: input.contactEmail,
    note: input.note || null,
    totalPrice: input.adults * rates.adult + input.children * rates.child,
  };
}

function isSortable(field: string): field is (typeof BOOKING_SORTABLE_FIELDS)[number] {
  return (BOOKING_SORTABLE_FIELDS as readonly string[]).includes(field);
}

export const bookingsApi = {
  async lookup(code: string, phone: string) {
    const item = [...guestRequests, ...bookings].find(
      (b) => b.code === code.trim().toUpperCase() && b.contactPhone === phone.trim(),
    );
    return item ? receipt(item) : null;
  },
  async reserve(input: BookingInput, signedIn: boolean) {
    if (signedIn) return (await bookingsApi.create(input)).code;
    const now = new Date().toISOString();
    validateDeparture(input);
    const booking: Booking = {
      ...details(input),
      id: crypto.randomUUID(),
      code: "OVN-" + crypto.randomUUID().slice(0, 8).toUpperCase(),
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
    guestRequests.push(booking);
    lastBookingId = booking.id;
    return booking.code;
  },
  list(params: ListParams<BookingFilters>): Promise<Page<Booking>> {
    const keyword = params.filters?.keyword.trim().toLowerCase() ?? "";
    const status = params.filters?.status ?? "";
    let rows = bookings;
    if (keyword) {
      rows = rows.filter(
        (booking) => booking.code.toLowerCase().includes(keyword) || booking.tourName.toLowerCase().includes(keyword),
      );
    }
    if (status) rows = rows.filter((booking) => booking.status === status);

    const { field, direction } = params.sort ?? { field: "createdAt", direction: "desc" };
    if (isSortable(field)) {
      const factor = direction === "asc" ? 1 : -1;
      rows = [...rows].sort((a, b) => (a[field] < b[field] ? -1 : a[field] > b[field] ? 1 : 0) * factor);
    }
    return settle(paginate(rows, params.page, params.size));
  },

  get(id: string): Promise<Booking> {
    const booking = bookings.find((item) => item.id === id);
    return booking ? settle(booking) : Promise.reject(notFound());
  },

  async create(input: BookingInput): Promise<Booking> {
    validateDeparture(input);
    sequence += 1;
    const now = new Date().toISOString();
    const booking: Booking = {
      id: `b-${sequence}`,
      code: `OVN-${sequence + 1000}`,
      ...details(input),
      status: "pending",
      createdAt: now,
      updatedAt: now,
    };
    bookings = [booking, ...bookings];
    lastBookingId = booking.id;
    return settle(booking);
  },

  async update(id: string, input: BookingInput): Promise<Booking> {
    const current = findEditable(id);
    if (
      current.tourId !== input.tourId ||
      current.departureDate !== input.departureDate ||
      current.adults !== input.adults ||
      current.children !== input.children
    )
      validateDeparture(input);
    const updated: Booking = { ...current, ...details(input), updatedAt: new Date().toISOString() };
    bookings = bookings.map((item) => (item.id === id ? updated : item));
    return settle(updated);
  },

  /** Cancels a pending request. */
  async remove(id: string): Promise<void> {
    const current = findEditable(id);
    bookings = bookings.map((item) =>
      item.id === current.id ? { ...item, status: "cancelled", updatedAt: new Date().toISOString() } : item,
    );
    return settle(undefined);
  },

  tourOptions(): Promise<TourOption[]> {
    return settle(
      tours.map(({ id, name, pricePerAdult, pricePerChild, departures }) => ({
        id,
        name,
        pricePerAdult,
        pricePerChild,
        departures,
      })),
    );
  },
};
