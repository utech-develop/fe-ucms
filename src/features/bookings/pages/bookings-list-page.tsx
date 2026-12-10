"use client";

import { PlusIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Can } from "@/shared/auth";
import { useApiErrorMessage } from "@/shared/hooks/use-api-error-message";
import { useListUrlState } from "@/shared/hooks/use-list-url-state";
import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { PageHeader } from "@/shared/ui/page-header";

import { useBookingsQuery } from "../api/queries";
import { BookingFilters } from "../components/booking-filters";
import { BookingsTable } from "../components/bookings-table";
import { BOOKING_FILTER_DEFAULTS, BOOKING_SORTABLE_FIELDS } from "../types/booking";

const DEFAULT_SORT = { field: "createdAt", direction: "desc" } as const;

export function BookingsListPage() {
  const t = useTranslations("bookings");
  const errorMessage = useApiErrorMessage();
  const list = useListUrlState({
    filterDefaults: BOOKING_FILTER_DEFAULTS,
    sortableFields: BOOKING_SORTABLE_FIELDS,
    defaultSort: DEFAULT_SORT,
  });
  const query = useBookingsQuery(list.params);
  const filters = list.params.filters ?? BOOKING_FILTER_DEFAULTS;

  return (
    <>
      <PageHeader
        title={t("title")}
        description={t("description")}
        actions={
          <Can permission="booking:create">
            <Button asChild>
              <Link href="/account/bookings/new">
                <PlusIcon aria-hidden="true" />
                {t("new")}
              </Link>
            </Button>
          </Can>
        }
      />
      <BookingFilters value={filters} onChange={list.setFilters} onReset={list.resetFilters} />
      <BookingsTable
        data={query.data}
        sort={list.params.sort}
        onSortChange={list.setSort}
        onPageChange={list.setPage}
        onSizeChange={list.setSize}
        isLoading={query.isPending}
        isFetching={query.isFetching && !query.isPending}
        error={query.isError ? errorMessage(query.error) : null}
        onRetry={() => void query.refetch()}
        filtered={Boolean(filters.keyword || filters.status)}
      />
    </>
  );
}
