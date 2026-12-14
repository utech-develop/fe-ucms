import { getTranslations } from "next-intl/server";
import { EmptyState } from "@/shared/ui/feedback/states";
import { PageHeader } from "@/shared/ui/page-header";
import { toursServerApi } from "../api/tours.server";
import { TourCard } from "../components/tour-card";
import { TourSearchForm, TourSort } from "../components/tour-search-form";
import { ToursPagination } from "../components/tours-pagination";
import { parseTourListParams, TOUR_FILTER_DEFAULTS } from "../types/tour";

type SearchParams = Record<string, string | string[] | undefined>;

export async function ToursListPage({
  searchParams,
  destination,
}: {
  searchParams: Promise<SearchParams>;
  destination?: string;
}) {
  const params = parseTourListParams({ ...(await searchParams), ...(destination ? { destination } : {}) });
  const [t, data, options] = await Promise.all([
    getTranslations("tours"),
    toursServerApi.list(params),
    toursServerApi.filterOptions(),
  ]);
  const controls = { filters: params.filters ?? TOUR_FILTER_DEFAULTS, sortOption: params.sortOption };
  return (
    <div className="mx-auto max-w-275 space-y-6">
      {!destination && <PageHeader title={t("title")} />}
      <TourSearchForm fixedDestination={destination} {...controls} {...options} />
      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p aria-live="polite" className="font-bold">
            {t("results", { total: data.total })}
          </p>
          <TourSort {...controls} />
        </div>
        {data.items.length ? (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.items.map((tour) => (
              <li key={tour.id}>
                <TourCard tour={tour} />
              </li>
            ))}
          </ul>
        ) : (
          <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
        )}
        <ToursPagination
          pathname={destination ? "/destinations/" + destination : "/tours"}
          page={data.page}
          totalPages={data.totalPages}
          {...controls}
        />
      </div>
    </div>
  );
}
