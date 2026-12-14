import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";

import { tourListQuery, type TourFilters } from "../types/tour";

type Props = { pathname?: string; page: number; totalPages: number; filters: TourFilters; sortOption: string };

export function ToursPagination({ pathname = "/tours", page, totalPages, filters, sortOption }: Props) {
  const t = useTranslations("tours");
  if (totalPages <= 1) return null;
  const href = (target: number) => ({
    pathname,
    query: tourListQuery({ ...filters, sortOption, page: target }),
  });

  return (
    <nav aria-label={t("pagination")} className="flex items-center justify-center gap-3">
      {page > 1 ? (
        <Button asChild variant="outline" size="sm">
          <Link href={href(page - 1)} rel="prev">
            <ChevronLeftIcon aria-hidden="true" />
            {t("previous")}
          </Link>
        </Button>
      ) : null}
      <span className="text-sm text-muted-foreground" aria-current="page">
        {t("pageOf", { page, totalPages })}
      </span>
      {page < totalPages ? (
        <Button asChild variant="outline" size="sm">
          <Link href={href(page + 1)} rel="next">
            {t("next")}
            <ChevronRightIcon aria-hidden="true" />
          </Link>
        </Button>
      ) : null}
    </nav>
  );
}
