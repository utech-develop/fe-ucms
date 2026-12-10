import { SearchIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { NativeSelect, NativeSelectOption } from "@/shared/ui/native-select";

import { TOUR_SORT_LABELS, TOUR_SORT_OPTIONS, type TourFilters } from "../types/tour";

/**
 * Plain GET form: works before (and without) JavaScript, and the result URL
 * can be shared. No `action`, so it submits to the current localized path.
 * Filters set by the home page search ride along as hidden fields.
 */
export function TourSearchForm({ filters, sortOption }: { filters: TourFilters; sortOption: string }) {
  const t = useTranslations("tours");
  const { keyword, ...carried } = filters;
  const filtered = Object.values(filters).some(Boolean) || Boolean(sortOption);

  return (
    <form role="search" className="flex flex-col gap-3 sm:flex-row sm:items-end">
      {Object.entries(carried).map(([name, value]) =>
        value ? <input key={name} type="hidden" name={name} value={value} /> : null,
      )}
      <div className="grid gap-1.5 sm:w-80">
        <Label htmlFor="tour-keyword">{t("searchLabel")}</Label>
        <div className="relative">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            id="tour-keyword"
            name="keyword"
            type="search"
            defaultValue={keyword}
            maxLength={100}
            placeholder={t("searchPlaceholder")}
            className="pl-8"
          />
        </div>
      </div>
      <div className="grid gap-1.5 sm:w-56">
        <Label htmlFor="tour-sort">{t("sortLabel")}</Label>
        <NativeSelect id="tour-sort" name="sort" defaultValue={sortOption} className="w-full">
          <NativeSelectOption value="">{t("sort.default")}</NativeSelectOption>
          {TOUR_SORT_OPTIONS.map((option) => (
            <NativeSelectOption key={option} value={option}>
              {t(`sort.${TOUR_SORT_LABELS[option]}`)}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <div className="flex gap-2">
        <Button type="submit">{t("submit")}</Button>
        {filtered ? (
          <Button asChild variant="ghost">
            <Link href="/tours">{t("reset")}</Link>
          </Button>
        ) : null}
      </div>
    </form>
  );
}
