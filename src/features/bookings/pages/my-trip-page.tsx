"use client";
import { useTranslations } from "next-intl";
import { Link } from "@/shared/i18n/navigation";
import { PageHeader } from "@/shared/ui/page-header";
import { useBookingQuery } from "../api/queries";
import { receipt } from "../api/bookings-api";
import { Ticket } from "./reservation-pages";
export function MyTripPage({ id }: { id: string }) {
  const t = useTranslations("reservation"),
    b = useTranslations("bookings"),
    c = useTranslations("common");
  const query = useBookingQuery(id);
  return (
    <>
      <Link href="/account/bookings" className="text-primary underline">
        {t("trips")}
      </Link>
      <PageHeader title={query.data?.code ?? t("summary")} />
      {query.isPending ? (
        <p role="status">{c("loading")}</p>
      ) : query.data ? (
        <Ticket result={receipt(query.data)} />
      ) : (
        <p role="alert">{b("notFound")}</p>
      )}
    </>
  );
}
