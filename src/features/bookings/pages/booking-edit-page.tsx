"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { isApiError } from "@/shared/api/api-error";
import { useApiErrorMessage } from "@/shared/hooks/use-api-error-message";
import { Link, useRouter } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { ErrorState, LoadingState } from "@/shared/ui/feedback/states";
import { PageHeader } from "@/shared/ui/page-header";

import { useBookingQuery, useUpdateBooking } from "../api/queries";
import { BookingForm, toFormValues } from "../components/booking-form";
import { BookingStatusBadge } from "../components/booking-status-badge";
import { isEditable } from "../types/booking";

export function BookingEditPage({ id }: { id: string }) {
  const t = useTranslations("bookings");
  const tc = useTranslations("common");
  const tt = useTranslations("table");
  const router = useRouter();
  const errorMessage = useApiErrorMessage();
  const query = useBookingQuery(id);
  const mutation = useUpdateBooking(id);

  if (query.isPending) return <LoadingState label={tc("loading")} />;

  if (query.isError) {
    const notFound = isApiError(query.error) && query.error.isNotFound;
    return (
      <ErrorState
        title={notFound ? t("notFound") : tt("loadError")}
        description={notFound ? undefined : errorMessage(query.error)}
        retryLabel={notFound ? undefined : tt("retry")}
        onRetry={notFound ? undefined : () => void query.refetch()}
      />
    );
  }

  const booking = query.data;

  return (
    <>
      <PageHeader
        title={t("editTitle", { code: booking.code })}
        description={<BookingStatusBadge status={booking.status} />}
      />
      {isEditable(booking) ? (
        <BookingForm
          editing
          initialValues={toFormValues(booking)}
          submitLabel={t("form.submitUpdate")}
          onSubmit={(values) => mutation.mutateAsync(values)}
          onSaved={(saved) => {
            toast.success(t("toast.updated", { code: saved.code }));
            router.push("/account/bookings");
          }}
        />
      ) : (
        <div className="space-y-4">
          <p className="rounded-lg bg-muted p-4 text-sm">{t("lockedNotice")}</p>
          <Button asChild variant="outline">
            <Link href="/account/bookings">{tc("back")}</Link>
          </Button>
        </div>
      )}
    </>
  );
}
