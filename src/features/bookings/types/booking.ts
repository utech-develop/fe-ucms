import { MAX_GUESTS, MIN_DAYS_BEFORE_DEPARTURE } from "@/shared/utils/tour-pricing";
import { z } from "zod";

import { todayIso } from "@/shared/utils/format";
import { rules, type ValidationT } from "@/shared/utils/validation";

export const BOOKING_STATUSES = ["pending", "confirmed", "cancelled", "completed"] as const;
export type BookingStatus = (typeof BOOKING_STATUSES)[number];

export type Booking = {
  id: string;
  code: string;
  tourId: string;
  tourName: string;
  /** `YYYY-MM-DD` */
  departureDate: string;
  adults: number;
  children: number;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  note: string | null;
  totalPrice: number;
  status: BookingStatus;
  progressStep?: 0 | 1 | 2 | 3;
  createdAt: string;
  updatedAt: string;
};

export type TourOption = {
  id: string;
  name: string;
  pricePerAdult: number;
  pricePerChild: number;
  departures: { date: string; seatsLeft: number; pricePerAdult?: number }[];
};

/** Filters kept in the URL. Empty string = not filtered. */
export type BookingFilters = {
  keyword: string;
  status: string;
};

export const BOOKING_FILTER_DEFAULTS: BookingFilters = { keyword: "", status: "" };
export const BOOKING_SORTABLE_FIELDS = ["createdAt", "departureDate", "totalPrice", "code"] as const;

/** Only pending requests can be edited or cancelled (enforced by the backend too). */
export function isEditable(booking: Pick<Booking, "status">) {
  return booking.status === "pending";
}

export function createBookingSchema(t: ValidationT, originalDate?: string) {
  return z
    .object({
      tourId: rules.requiredSelect(t),
      departureDate: rules
        .requiredText(t, 10)
        .refine((date) => date === originalDate || date >= todayIso(MIN_DAYS_BEFORE_DEPARTURE), {
          message: t("departureTooSoon", { days: MIN_DAYS_BEFORE_DEPARTURE }),
        }),
      adults: rules.int(t, 1, MAX_GUESTS),
      children: rules.int(t, 0, MAX_GUESTS),
      contactName: rules.requiredText(t, 100),
      contactPhone: rules.phoneVn(t),
      contactEmail: z.union([z.literal(""), rules.email(t)]),
      note: rules.optionalText(t, 500),
    })
    .refine((values) => values.adults + values.children <= MAX_GUESTS, {
      path: ["adults"],
      message: t("maxGuests", { max: MAX_GUESTS }),
    });
}

export type BookingFormValues = z.infer<ReturnType<typeof createBookingSchema>>;
export const BOOKING_FORM_FIELDS = [
  "tourId",
  "departureDate",
  "adults",
  "children",
  "contactName",
  "contactPhone",
  "contactEmail",
  "note",
] as const satisfies readonly (keyof BookingFormValues)[];

export type BookingInput = BookingFormValues;
