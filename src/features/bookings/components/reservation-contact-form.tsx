"use client";
import { useTranslations } from "next-intl";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { TextField, TextareaField } from "@/shared/ui/form/form-fields";
import { rules } from "@/shared/utils/validation";
import { bookingsApi } from "../api/bookings-api";
import { bookingKeys } from "../api/queries";
import type { Selection } from "../api/reservation.server";

export function ReservationContactForm({
  trip,
  name,
  phone,
  email,
  signedIn,
}: {
  trip: Selection;
  name: string;
  phone: string;
  email: string;
  signedIn: boolean;
}) {
  const t = useTranslations("reservation"),
    tv = useTranslations("validation"),
    router = useRouter(),
    client = useQueryClient();
  const schema = z.object({
    contactName: rules.requiredText(tv, 100),
    contactPhone: rules.phoneVn(tv),
    contactEmail: z.union([z.literal(""), rules.email(tv)]),
    note: rules.optionalText(tv, 500),
    consent: z.boolean().refine((v) => v, tv("required")),
  });
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: { contactName: name, contactPhone: phone, contactEmail: email, note: "", consent: false },
  });
  const request = useMutation({
    mutationFn: ({ contactName, contactPhone, contactEmail, note }: z.infer<typeof schema>) =>
      bookingsApi.reserve(
        {
          tourId: trip.tourId,
          departureDate: trip.departureDate,
          adults: trip.adults,
          children: trip.children,
          contactName,
          contactPhone,
          contactEmail,
          note,
        },
        signedIn,
      ),
    onSuccess: () => {
      client.removeQueries({ queryKey: ["last-reservation"] });
      void client.invalidateQueries({ queryKey: bookingKeys.lists() });
      router.push("/bookings/sent");
    },
  });
  return (
    <form className="grid gap-4" noValidate onSubmit={form.handleSubmit((data) => request.mutate(data))}>
      <TextField required name="contactName" label={t("name")} control={form.control} autoComplete="name" />
      <TextField required name="contactPhone" label={t("phone")} control={form.control} type="tel" autoComplete="tel" />
      <TextField name="contactEmail" label={t("email")} control={form.control} type="email" autoComplete="email" />
      <TextareaField name="note" label={t("note")} control={form.control} />
      <label className="flex items-start gap-3">
        <input
          {...form.register("consent")}
          required
          aria-invalid={!!form.formState.errors.consent}
          aria-describedby="reservation-consent-error"
          className="mt-1 size-5 shrink-0"
          type="checkbox"
        />
        {t("agree", { operator: trip.operator })}
      </label>
      <span id="reservation-consent-error" className="text-sm text-destructive">
        {form.formState.errors.consent?.message}
      </span>
      {request.isError && <p role="alert">{t("invalid")}</p>}
      <Button size="xl" disabled={request.isPending}>
        {t("submit")}
      </Button>
    </form>
  );
}
