import { ClockIcon, MapPinIcon } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { formatCurrency } from "@/shared/utils/format";

import type { Tour } from "../types/tour";

export function TourCard({ tour }: { tour: Tour }) {
  const t = useTranslations("tours");
  const locale = useLocale();
  const headingId = `tour-${tour.id}`;

  return (
    <article
      aria-labelledby={headingId}
      className="flex h-full flex-col gap-3 rounded-xl border bg-card p-5 text-card-foreground shadow-xs"
    >
      <h2 id={headingId} className="font-heading text-lg leading-snug font-semibold">
        {tour.name}
      </h2>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <li className="flex items-center gap-1.5">
          <MapPinIcon className="size-4" aria-hidden="true" />
          {tour.destination}
        </li>
        <li className="flex items-center gap-1.5">
          <ClockIcon className="size-4" aria-hidden="true" />
          {t("duration", { days: tour.durationDays, nights: tour.durationDays - 1 })}
        </li>
      </ul>
      <p className="flex-1 text-sm text-muted-foreground">{tour.summary}</p>
      <div className="flex flex-wrap items-end justify-between gap-3 border-t pt-3">
        <p>
          <span className="text-lg font-bold text-primary">
            {t("pricePerAdult", { price: formatCurrency(tour.pricePerAdult, locale) })}
          </span>{" "}
          <span className="text-sm text-muted-foreground">{t("perAdult")}</span>
        </p>
        <Button asChild size="sm">
          <Link href="/account/bookings/new">{t("book")}</Link>
        </Button>
      </div>
    </article>
  );
}
