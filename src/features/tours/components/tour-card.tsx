import { useTranslations } from "next-intl";
import { MediaCard, MediaCardFooter } from "@/shared/ui/media-card";
import { MetaList } from "@/shared/ui/meta-list";
import { Monogram } from "@/shared/ui/monogram";
import { Price } from "@/shared/ui/price";
import { Scene } from "@/shared/ui/scene";
import { SeatAvailability } from "@/shared/ui/seat-availability";
import { formatDate } from "@/shared/utils/format";
import type { Tour } from "../types/tour";

export function TourCard({ tour }: { tour: Tour }) {
  const t = useTranslations("tours");
  const h = useTranslations("home");
  const headingId = `tour-${tour.id}`;
  const { departure, operator } = tour;
  return (
    <MediaCard
      href={`/tours/${tour.id}${departure ? `?departure=${departure.date}` : ""}`}
      labelledBy={headingId}
      media={<Scene uid={headingId} destinationId={tour.destinationId} />}
      tag={tour.category}
    >
      <p className="text-sm text-muted-foreground">{tour.destination}</p>
      <h2 id={headingId} className="text-xl leading-tight font-bold">
        {tour.name}
      </h2>
      <MetaList>
        {t("duration", { days: tour.durationDays, nights: tour.durationDays - 1 })}
        {t("origin", { place: tour.departureFrom })}
        {tour.transport}
      </MetaList>
      {operator && (
        <div className="mb-2 flex items-center gap-2 text-sm">
          <Monogram size="xs" text={operator.shortName} color={operator.brandColor} />
          {operator.name}
        </div>
      )}
      <MediaCardFooter className="items-center gap-3">
        <div className="text-sm">
          {departure ? (
            <>
              <p>{t("departure", { date: formatDate(departure.date) })}</p>
              <SeatAvailability seatsLeft={departure.seatsLeft} />
            </>
          ) : (
            h("noSchedule")
          )}
        </div>
        <Price amount={tour.pricePerAdult} from={!departure} className="shrink-0 text-right" />
      </MediaCardFooter>
    </MediaCard>
  );
}
