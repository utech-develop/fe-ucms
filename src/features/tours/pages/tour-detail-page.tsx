import { getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { Link } from "@/shared/i18n/navigation";
import { Breadcrumb } from "@/shared/ui/breadcrumb";
import { FactGrid } from "@/shared/ui/fact-grid";
import { Monogram } from "@/shared/ui/monogram";
import { PageHeader } from "@/shared/ui/page-header";
import { Scene } from "@/shared/ui/scene";
import { ContentSection } from "@/shared/ui/section";
import { Timeline } from "@/shared/ui/timeline";
import { VerifiedBadge } from "@/shared/ui/verified-badge";
import { todayIso } from "@/shared/utils/format";
import { MIN_DAYS_BEFORE_DEPARTURE } from "@/shared/utils/tour-pricing";
import { toursServerApi } from "../api/tours.server";
import { DeparturePicker } from "../components/departure-picker";

export async function TourDetailPage({ id, departure }: { id: string; departure?: string }) {
  const [tour, t] = await Promise.all([toursServerApi.detail(id), getTranslations()]);
  if (!tour) notFound();
  const d = await getTranslations("tourDetail");
  return (
    <article className="space-y-6">
      <Breadcrumb items={[{ label: t("nav.tours"), href: "/tours" }, { label: tour.destination }]} />
      <PageHeader title={tour.name} description={tour.summary} />
      {tour.operator && (
        <div className="flex flex-wrap items-center gap-2">
          <Monogram size="xs" text={tour.operator.shortName} color={tour.operator.brandColor} />
          <Link className="font-bold underline" href={`/operators/${tour.operatorId}`}>
            {tour.operator.name}
          </Link>
          {tour.operator.licenceVerified && <VerifiedBadge>{t("home.licenceVerified")}</VerifiedBadge>}
        </div>
      )}
      <div className="grid h-56 gap-2 overflow-hidden rounded-xl md:h-80 md:grid-cols-[2fr_1fr] md:grid-rows-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className={i === 0 ? "md:row-span-2" : "hidden md:block"}>
            <Scene destinationId={tour.destinationId} variant={i} uid={`gallery-${id}-${i}`} />
          </div>
        ))}
      </div>
      <a href="#booking" className="inline-block font-semibold text-primary underline lg:hidden">
        {d("shortcut")}
      </a>
      <DeparturePicker
        key={id + (departure ?? "")}
        requestedDate={departure}
        tour={{
          id: tour.id,
          departures: tour.departures,
          pricePerAdult: tour.pricePerAdult,
          pricePerChild: tour.pricePerChild,
        }}
        earliest={todayIso(MIN_DAYS_BEFORE_DEPARTURE)}
        info={
          <>
            <FactGrid
              items={[
                {
                  label: t("home.durationLabel"),
                  value: t("home.duration", { days: tour.durationDays, nights: tour.durationDays - 1 }),
                },
                { label: d("origin"), value: tour.departureFrom },
                ...(tour.transport ? [{ label: d("transport"), value: tour.transport }] : []),
                { label: d("category"), value: tour.category },
              ]}
            />
            <ContentSection title={d("itinerary")}>
              {tour.itinerary ? (
                <Timeline
                  stops={tour.itinerary.map((day, index) => ({
                    ...day,
                    title: t("tourDetail.day", { day: index + 1, title: day.title }),
                  }))}
                />
              ) : (
                <p>{d("pending")}</p>
              )}
            </ContentSection>
          </>
        }
        terms={
          <>
            <div className="grid gap-x-6 sm:grid-cols-2">
              {(["included", "excluded"] as const).map((key) => (
                <ContentSection key={key} title={d(key)}>
                  {tour[key] ? (
                    <ul className="list-disc space-y-2 pl-5">
                      {tour[key].map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{d("pending")}</p>
                  )}
                </ContentSection>
              ))}
            </div>
            <ContentSection title={d("policy")}>
              <p>{d(tour.cancellationPolicy ?? "pending")}</p>
            </ContentSection>
          </>
        }
      />
    </article>
  );
}
