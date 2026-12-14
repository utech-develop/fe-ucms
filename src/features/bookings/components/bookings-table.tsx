"use client";

import { useLocale, useTranslations } from "next-intl";

import type { Page, SortState } from "@/shared/api/types";
import { Can } from "@/shared/auth";
import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { DataTable, type DataTableColumn } from "@/shared/ui/data-table/data-table";
import { formatCurrency, formatDate, maskPhone } from "@/shared/utils/format";

import { isEditable, type Booking } from "../types/booking";
import { BookingStatusBadge } from "./booking-status-badge";
import { DeleteBookingButton } from "./delete-booking-button";

type Props = {
  data: Page<Booking> | undefined;
  sort?: SortState;
  onSortChange: (sort: SortState | undefined) => void;
  onPageChange: (page: number) => void;
  onSizeChange: (size: number) => void;
  isLoading: boolean;
  isFetching: boolean;
  error: string | null;
  onRetry: () => void;
  filtered: boolean;
};

export function BookingsTable({ filtered, ...props }: Props) {
  const t = useTranslations("bookings");
  const tc = useTranslations("common");
  const locale = useLocale();

  const columns: DataTableColumn<Booking>[] = [
    {
      id: "code",
      header: t("columns.code"),
      sortField: "code",
      cell: (row) => (
        <Link className="font-medium whitespace-nowrap text-primary underline" href={`/account/bookings/${row.id}`}>
          {row.code}
        </Link>
      ),
    },
    {
      id: "tour",
      header: t("columns.tour"),
      cell: (row) => <span className="line-clamp-2 min-w-48">{row.tourName}</span>,
    },
    {
      id: "departureDate",
      header: t("columns.departureDate"),
      sortField: "departureDate",
      cell: (row) => formatDate(row.departureDate),
    },
    {
      id: "guests",
      header: t("columns.guests"),
      cell: (row) => t("guests", { adults: row.adults, children: row.children }),
    },
    {
      id: "contact",
      header: t("columns.contact"),
      // Personal data is masked in lists.
      cell: (row) => <span className="whitespace-nowrap">{maskPhone(row.contactPhone)}</span>,
    },
    {
      id: "total",
      header: t("columns.total"),
      sortField: "totalPrice",
      className: "text-right",
      cell: (row) => <span className="whitespace-nowrap">{formatCurrency(row.totalPrice, locale)}</span>,
    },
    {
      id: "status",
      header: t("columns.status"),
      cell: (row) => <BookingStatusBadge status={row.status} />,
    },
    {
      id: "createdAt",
      header: t("columns.createdAt"),
      sortField: "createdAt",
      cell: (row) => formatDate(row.createdAt),
    },
    {
      id: "actions",
      header: t("columns.actions"),
      cell: (row) =>
        isEditable(row) ? (
          <div className="flex gap-1">
            <Can permission="booking:update">
              <Button asChild variant="ghost" size="sm">
                <Link href={`/account/bookings/${row.id}/edit`} aria-label={`${tc("edit")} ${row.code}`}>
                  {tc("edit")}
                </Link>
              </Button>
            </Can>
            <DeleteBookingButton booking={row} />
          </div>
        ) : null,
    },
  ];

  return (
    <DataTable
      {...props}
      columns={columns}
      getRowId={(row) => row.id}
      caption={t("title")}
      emptyTitle={filtered ? t("emptyFiltered") : t("empty")}
      emptyDescription={filtered ? undefined : t("emptyDescription")}
      emptyAction={
        filtered ? null : (
          <Can permission="booking:create">
            <Button asChild>
              <Link href="/account/bookings/new">{t("new")}</Link>
            </Button>
          </Can>
        )
      }
    />
  );
}
