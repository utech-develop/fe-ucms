"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { Can } from "@/shared/auth";
import { useApiErrorMessage } from "@/shared/hooks/use-api-error-message";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/shared/ui/alert-dialog";
import { Button } from "@/shared/ui/button";

import { useDeleteBooking } from "../api/queries";
import type { Booking } from "../types/booking";

export function DeleteBookingButton({ booking, onDeleted }: { booking: Booking; onDeleted?: () => void }) {
  const t = useTranslations("bookings");
  const errorMessage = useApiErrorMessage();
  const mutation = useDeleteBooking();

  async function confirm() {
    try {
      await mutation.mutateAsync(booking.id);
      toast.success(t("toast.deleted", { code: booking.code }));
      onDeleted?.();
    } catch (error) {
      toast.error(errorMessage(error));
    }
  }

  return (
    <Can permission="booking:cancel">
      <AlertDialog>
        <AlertDialogTrigger asChild>
          <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive">
            {t("delete.button")}
          </Button>
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t("delete.title", { code: booking.code })}</AlertDialogTitle>
            <AlertDialogDescription>{t("delete.description")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{t("delete.keep")}</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={confirm} disabled={mutation.isPending}>
              {t("delete.confirm")}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Can>
  );
}
