import { useTranslations } from "next-intl";

import type { Page } from "@/shared/api/types";
import { EmptyState } from "@/shared/ui/feedback/states";
import { PageHeader } from "@/shared/ui/page-header";

import { toursServerApi } from "../api/tours.server";
import { TourCard } from "../components/tour-card";
import { TourSearchForm } from "../components/tour-search-form";
import { ToursPagination } from "../components/tours-pagination";
import { parseTourListParams, TOUR_FILTER_DEFAULTS, type Tour, type TourFilters } from "../types/tour";

type SearchParams = Record<string, string | string[] | undefined>;

/**
 * Server Component: the tours are in the HTML for search engines and link
 * previews. Errors go to the route's `error.tsx`.
 */
export async function ToursListPage({ searchParams }: { searchParams: Promise<SearchParams> }) {
  const params = parseTourListParams(await searchParams);
  const data = await toursServerApi.list(params);
  return <ToursListView data={data} filters={params.filters ?? TOUR_FILTER_DEFAULTS} sortOption={params.sortOption} />;
}

type ViewProps = { data: Page<Tour>; filters: TourFilters; sortOption: string };

function ToursListView({ data, filters, sortOption }: ViewProps) {
  const t = useTranslations("tours");

  return (
    <div className="space-y-6">
      <PageHeader title={t("title")} description={t("description")} />
      <TourSearchForm filters={filters} sortOption={sortOption} />
      <p className="text-sm text-muted-foreground" aria-live="polite">
        {t("results", { total: data.total })}
      </p>
      {data.items.length ? (
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.items.map((tour) => (
            <li key={tour.id}>
              <TourCard tour={tour} />
            </li>
          ))}
        </ul>
      ) : (
        <EmptyState title={t("emptyTitle")} description={t("emptyDescription")} />
      )}
      <ToursPagination page={data.page} totalPages={data.totalPages} filters={filters} sortOption={sortOption} />
    </div>
  );
}
