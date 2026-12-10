import { keepPreviousData, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import type { ListParams } from "@/shared/api/types";

import type { BookingFilters, BookingInput } from "../types/booking";
import { bookingsApi } from "./bookings-api";

/** Query keys in one place so invalidation stays consistent. */
export const bookingKeys = {
  all: ["bookings"] as const,
  lists: () => [...bookingKeys.all, "list"] as const,
  list: (params: ListParams<BookingFilters>) => [...bookingKeys.lists(), params] as const,
  detail: (id: string) => [...bookingKeys.all, "detail", id] as const,
  tourOptions: ["tour-options"] as const,
};

export function useBookingsQuery(params: ListParams<BookingFilters>) {
  return useQuery({
    queryKey: bookingKeys.list(params),
    queryFn: () => bookingsApi.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useBookingQuery(id: string) {
  return useQuery({
    queryKey: bookingKeys.detail(id),
    queryFn: () => bookingsApi.get(id),
  });
}

export function useTourOptionsQuery() {
  return useQuery({
    queryKey: bookingKeys.tourOptions,
    queryFn: () => bookingsApi.tourOptions(),
    staleTime: 10 * 60_000,
  });
}

export function useCreateBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: BookingInput) => bookingsApi.create(input),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: bookingKeys.lists() }),
  });
}

export function useUpdateBooking(id: string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: BookingInput) => bookingsApi.update(id, input),
    onSuccess: (booking) => {
      queryClient.setQueryData(bookingKeys.detail(id), booking);
      return queryClient.invalidateQueries({ queryKey: bookingKeys.lists() });
    },
  });
}

export function useDeleteBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => bookingsApi.remove(id),
    onSuccess: (_data, id) => {
      queryClient.removeQueries({ queryKey: bookingKeys.detail(id) });
      return queryClient.invalidateQueries({ queryKey: bookingKeys.lists() });
    },
  });
}
