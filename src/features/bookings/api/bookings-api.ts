import { departureRates } from "@/shared/utils/tour-pricing";
import { createMockBookings } from "@/mock-data/bookings";
import { tours } from "@/mock-data/catalog";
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
    return settle(booking);
  },

  async update(id: string, input: BookingInput): Promise<Booking> {
    const current = findEditable(id);
    const updated: Booking = { ...current, ...details(input), updatedAt: new Date().toISOString() };
    bookings = bookings.map((item) => (item.id === id ? updated : item));
    return settle(updated);
  },

  /** Cancels a pending request. */
  async remove(id: string): Promise<void> {
    findEditable(id);
    bookings = bookings.filter((item) => item.id !== id);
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
