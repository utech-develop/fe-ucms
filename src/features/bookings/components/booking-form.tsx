"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";

import { useApiErrorMessage } from "@/shared/hooks/use-api-error-message";
import { useUnsavedChanges } from "@/shared/hooks/use-unsaved-changes";
import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { LoadingState, ErrorState } from "@/shared/ui/feedback/states";
import { FieldGroup, FieldLegend, FieldSet } from "@/shared/ui/field";
import { applyFieldErrors } from "@/shared/ui/form/apply-field-errors";
import { NumberField, SelectField, TextareaField, TextField } from "@/shared/ui/form/form-fields";
import { bookableDepartures, departureRates } from "@/shared/utils/tour-pricing";
import { formatCurrency, formatDate } from "@/shared/utils/format";

import { useTourOptionsQuery } from "../api/queries";
import { BOOKING_FORM_FIELDS, createBookingSchema, type Booking, type BookingFormValues } from "../types/booking";

const EMPTY: BookingFormValues = {
  tourId: "",
  departureDate: "",
  adults: 2,
  children: 0,
  contactName: "",
  contactPhone: "",
  contactEmail: "",
  note: "",
};

export function toFormValues(booking: Booking): BookingFormValues {
  return {
    tourId: booking.tourId,
    departureDate: booking.departureDate,
    adults: booking.adults,
    children: booking.children,
    contactName: booking.contactName,
    contactPhone: booking.contactPhone,
    contactEmail: booking.contactEmail,
    note: booking.note ?? "",
  };
}

type Props = {
  initialValues?: Partial<BookingFormValues>;
  editing?: boolean;
  submitLabel: string;
  /** Saves the values and returns the saved booking. Errors are shown by the form. */
  onSubmit: (values: BookingFormValues) => Promise<Booking>;
  onSaved: (booking: Booking) => void;
};

/**
 * Create and edit share this form. Client-side rules come from Zod; business
 * rules come back from the API as `fieldErrors` and land on the same fields.
 */
export function BookingForm({ initialValues = EMPTY, editing = false, submitLabel, onSubmit, onSaved }: Props) {
  const t = useTranslations("bookings.form");
  const table = useTranslations("table");
  const detail = useTranslations("tourDetail");
  const tv = useTranslations("validation");
  const tc = useTranslations("common");
  const tf = useTranslations("form");
  const locale = useLocale();
  const errorMessage = useApiErrorMessage();
  const tours = useTourOptionsQuery();

  const originalDate = editing ? initialValues.departureDate : undefined;
  const schema = useMemo(() => createBookingSchema(tv, originalDate), [tv, originalDate]);
  const form = useForm<BookingFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { ...EMPTY, ...initialValues },
  });
  const { isDirty, isSubmitting } = form.formState;
  useUnsavedChanges(isDirty, tf("unsavedConfirm"));

  const [tourId, adults, children, date] = useWatch({
    control: form.control,
    name: ["tourId", "adults", "children", "departureDate"],
  });
  const tour = tours.data?.find((tour) => tour.id === tourId);
  const rates = tour && departureRates(tour, date);
  const tourOptions = (tours.data ?? []).map((tour) => ({ value: tour.id, label: tour.name }));

  const available = bookableDepartures(tour?.departures ?? []);
  const dates = available.map((departure) => departure.date);
  if (
    editing &&
    initialValues.tourId === tourId &&
    initialValues.departureDate &&
    !dates.includes(initialValues.departureDate)
  )
    dates.unshift(initialValues.departureDate);

  async function submit(values: BookingFormValues) {
    const sameTrip =
      editing &&
      (["tourId", "departureDate", "adults", "children"] as const).every((key) => values[key] === initialValues[key]);
    if (!sameTrip) {
      const departure = available.find((item) => item.date === values.departureDate);
      if (!departure) {
        form.setError("departureDate", { message: t("chooseDeparture") }, { shouldFocus: true });
        return;
      }
      if (values.adults + values.children > departure.seatsLeft) {
        form.setError("adults", { message: detail("over", { seats: departure.seatsLeft }) }, { shouldFocus: true });
        return;
      }
    }
    try {
      const booking = await onSubmit(values);
      form.reset(values); // clears `isDirty`, so the unsaved-changes guard lets us leave
      onSaved(booking);
    } catch (error) {
      if (!applyFieldErrors(error, form.setError, BOOKING_FORM_FIELDS)) toast.error(errorMessage(error));
    }
  }

  if (tours.isPending) return <LoadingState label={tc("loading")} />;
  if (tours.isError)
    return (
      <ErrorState title={errorMessage(tours.error)} onRetry={() => void tours.refetch()} retryLabel={table("retry")} />
    );

  return (
    <form onSubmit={form.handleSubmit(submit)} noValidate className="max-w-3xl">
      <FieldGroup>
        <FieldSet>
          <FieldLegend>{t("sectionTrip")}</FieldLegend>
          <FieldGroup className="grid gap-4 sm:grid-cols-2">
            <SelectField
              control={form.control}
              name="tourId"
              label={t("tour")}
              placeholder={t("tourPlaceholder")}
              options={tourOptions}
              className="sm:col-span-2"
              required
            />
            <SelectField
              control={form.control}
              name="departureDate"
              options={dates.map((value) => ({ value, label: formatDate(value) }))}
              placeholder={tour && !dates.length ? t("noDates") : t("chooseDeparture")}
              disabled={!dates.length}
              label={t("departureDate")}
              description={t("departureHint")}
              required
            />
            <div className="grid grid-cols-2 gap-4">
              <NumberField control={form.control} name="adults" label={t("adults")} min={1} max={20} required />
              <NumberField control={form.control} name="children" label={t("children")} min={0} max={20} />
            </div>
            {rates && Number.isFinite(adults) && Number.isFinite(children) ? (
              <p className="text-sm text-muted-foreground sm:col-span-2" aria-live="polite">
                {t("estimatedTotal")}:{" "}
                <strong className="text-foreground">
                  {formatCurrency(rates.adult * adults + rates.child * children, locale)}
                </strong>
              </p>
            ) : null}
          </FieldGroup>
        </FieldSet>

        <FieldSet>
          <FieldLegend>{t("sectionContact")}</FieldLegend>
          <FieldGroup className="grid gap-4 sm:grid-cols-2">
            <TextField
              control={form.control}
              name="contactName"
              label={t("contactName")}
              autoComplete="name"
              className="sm:col-span-2"
              required
            />
            <TextField
              control={form.control}
              name="contactPhone"
              type="tel"
              inputMode="tel"
              label={t("contactPhone")}
              autoComplete="tel"
              required
            />
            <TextField
              control={form.control}
              name="contactEmail"
              type="email"
              label={t("contactEmail")}
              autoComplete="email"
            />
            <TextareaField
              control={form.control}
              name="note"
              label={t("note")}
              placeholder={t("notePlaceholder")}
              className="sm:col-span-2"
              rows={3}
            />
          </FieldGroup>
        </FieldSet>

        <div className="flex gap-2">
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? tc("saving") : submitLabel}
          </Button>
          <Button asChild variant="outline">
            <Link href="/account/bookings">{tc("cancel")}</Link>
          </Button>
        </div>
      </FieldGroup>
    </form>
  );
}
