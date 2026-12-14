import { useTranslations } from "next-intl";

import { MediaCard, MediaCardFooter, MediaCardTitle } from "@/shared/ui/media-card";
import { MetaList } from "@/shared/ui/meta-list";
import { Price } from "@/shared/ui/price";
import { Scene } from "@/shared/ui/scene";
import { SeatAvailability } from "@/shared/ui/seat-availability";

import { departureDay, type HomeTour } from "../types/home";

export function UpcomingTourCard({ tour, index }: { tour: HomeTour; index: number }) {
  const t = useTranslations("home");
  const headingId = `home-tour-${tour.id}`;
  const next = tour.nextDeparture;
  const day = next && departureDay(next.date);

  return (
    <MediaCard
      href={`/tours/${tour.id}${next ? `?departure=${next.date}` : ""}`}
      labelledBy={headingId}
      tag={tour.category}
      media={<Scene destinationId={tour.destinationId} variant={index % 3} uid={headingId} />}
    >
      <MediaCardTitle id={headingId}>{tour.name}</MediaCardTitle>
      <MetaList>
        {t("duration", { days: tour.durationDays, nights: tour.durationDays - 1 })}
        {t("departFrom", { place: tour.departureFrom })}
      </MetaList>
      <MetaList>{tour.operatorName}</MetaList>
      <MediaCardFooter>
        <span className="text-sm">
          {next && day ? (
            <>
              {t("nextDeparture")}{" "}
              <b className="whitespace-nowrap tabular-nums">
                {t("departureDay", { weekday: t(`weekday${day.weekday}`), date: day.date })}
              </b>
              <br />
              <SeatAvailability seatsLeft={next.seatsLeft} />
            </>
          ) : (
            <span className="text-muted-foreground">{t("noSchedule")}</span>
          )}
        </span>
        <Price amount={tour.pricePerAdult} from={!next} className="text-right" />
      </MediaCardFooter>
    </MediaCard>
  );
}
