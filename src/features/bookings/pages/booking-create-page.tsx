"use client";

import { useTranslations } from "next-intl";
import { toast } from "sonner";

import { useRouter } from "@/shared/i18n/navigation";
import { PageHeader } from "@/shared/ui/page-header";

import { useCreateBooking } from "../api/queries";
import { BookingForm } from "../components/booking-form";

import type { BookingFormValues } from "../types/booking";

export function BookingCreatePage({ initialValues }: { initialValues?: Partial<BookingFormValues> }) {
  const t = useTranslations("bookings");
  const router = useRouter();
  const mutation = useCreateBooking();

  return (
    <>
      <PageHeader title={t("newTitle")} description={t("newDescription")} />
      <BookingForm
        initialValues={initialValues}
        submitLabel={t("form.submitCreate")}
        onSubmit={(values) => mutation.mutateAsync(values)}
        onSaved={(booking) => {
          toast.success(t("toast.created", { code: booking.code }));
          router.push("/account/bookings");
        }}
      />
    </>
  );
}
