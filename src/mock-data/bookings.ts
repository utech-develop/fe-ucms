import { tours } from "./catalog";

export type MockBookingStatus = "pending" | "confirmed" | "cancelled" | "completed";

export type MockBooking = {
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
  status: MockBookingStatus;
  progressStep?: 0 | 1 | 2 | 3;
  createdAt: string;
  updatedAt: string;
};

function daysFromNow(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

/**
 * Booking requests of the demo account. Returns a fresh copy each call, so a
 * caller can change its list without touching the seed.
 */
export function createMockBookings(): MockBooking[] {
  const statuses: MockBookingStatus[] = ["pending", "confirmed", "completed", "cancelled"];
  return Array.from({ length: 23 }, (_, index) => {
    const tour = tours[index % tours.length];
    const adults = (index % 3) + 1;
    const children = index % 2;
    const createdAt = new Date(Date.UTC(2026, 10, 1 + index, 2, 0, 0)).toISOString();
    return {
      id: `b-${index + 1}`,
      code: `OVN-${String(1000 + index + 1)}`,
      tourId: tour.id,
      tourName: tour.name,
      departureDate: daysFromNow(10 + index * 3),
      adults,
      children,
      contactName: "Nguyễn Văn An",
      contactPhone: "0912345678",
      contactEmail: "an.nguyen@example.com",
      note: index % 4 === 0 ? "Cần phòng tầng thấp" : null,
      totalPrice: adults * tour.pricePerAdult + children * tour.pricePerChild,
      status: statuses[index % statuses.length],
      progressStep: index % 4 === 2 ? 3 : index % 4 === 1 ? (index % 8 === 1 ? 1 : 2) : 0,
      createdAt,
      updatedAt: createdAt,
    };
  });
}
