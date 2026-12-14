"use client";

import { useState } from "react";
import { Chip } from "@/shared/ui/chip";
import { DataTablePagination } from "@/shared/ui/data-table/data-table-pagination";
import { BookingStatusBadge } from "../components/booking-status-badge";
import { formatDate } from "@/shared/utils/format";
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
  const [asTable, setAsTable] = useState(false);
  const r = useTranslations("reservation");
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
        title={r("trips")}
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
      <div className="flex gap-2">
        <Chip selected={!asTable} onClick={() => setAsTable(false)}>
          {r("cards")}
        </Chip>
        <Chip selected={asTable} onClick={() => setAsTable(true)}>
          {r("table")}
        </Chip>
      </div>
      {!asTable && query.data?.items.length ? (
        <>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {query.data.items.map((row) => (
              <li key={row.id}>
                <Link
                  href={`/account/bookings/${row.id}`}
                  className="flex h-full flex-col items-start gap-2 rounded-lg border bg-card p-5 hover:border-primary"
                >
                  <BookingStatusBadge status={row.status} />
                  <h2 className="text-lg font-bold">{row.tourName}</h2>
                  <p>
                    {row.code} · {formatDate(row.departureDate)}
                  </p>
                  <p>{r("group", { adults: row.adults, children: row.children })}</p>
                  <span className="mt-auto text-sm font-bold text-primary">{r("details")} →</span>
                </Link>
              </li>
            ))}
          </ul>
          <DataTablePagination {...query.data} onPageChange={list.setPage} onSizeChange={list.setSize} />
        </>
      ) : (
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
      )}
    </>
  );
}
