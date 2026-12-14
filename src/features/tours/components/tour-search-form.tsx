"use client";

import { useTranslations } from "next-intl";

import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { ChevronDown, SlidersHorizontal } from "lucide-react";
import { useId } from "react";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { NativeSelect, NativeSelectOption } from "@/shared/ui/native-select";
import { Panel } from "@/shared/ui/panel";

import { TOUR_SORT_LABELS, TOUR_SORT_OPTIONS, type TourFilters } from "../types/tour";

type Props = { filters: TourFilters; sortOption: string };
type Option = { id: string; name: string };

export function TourSort({ filters, sortOption }: Props) {
  const t = useTranslations("tours");
  return (
    <form className="flex items-center gap-2">
      {Object.entries(filters)
        .filter(([, value]) => value)
        .map(([key, value]) => (
          <input type="hidden" key={key} name={key} value={value} />
        ))}
      <Label className="shrink-0" htmlFor="sort">
        {t("sortLabel")}
      </Label>
      <NativeSelect
        size="sm"
        className="[&>select]:inline-flex [&>select]:items-center"
        name="sort"
        id="sort"
        key={sortOption}
        defaultValue={sortOption}
        onChange={(event) => event.currentTarget.form?.requestSubmit()}
      >
        <NativeSelectOption value="">{t("sort.default")}</NativeSelectOption>
        {TOUR_SORT_OPTIONS.map((id) => (
          <NativeSelectOption key={id} value={id}>
            {t(`sort.${TOUR_SORT_LABELS[id]}`)}
          </NativeSelectOption>
        ))}
      </NativeSelect>
      <noscript>
        <Button type="submit">{t("submit")}</Button>
      </noscript>
    </form>
  );
}

type FilterProps = Props & { fixedDestination?: string; destinations: Option[]; months: string[] };

function FilterFields({ filters, sortOption, destinations, months, fixedDestination }: FilterProps) {
  const t = useTranslations("tours");
  const h = useTranslations("home");
  const id = useId();
  const fields: {
    name: "destination" | "duration" | "month" | "price";
    label: string;
    all: string;
    options: Option[];
  }[] = [
    { name: "destination", label: t("destinationLabel"), all: t("all"), options: destinations },
    {
      name: "duration",
      label: h("durationLabel"),
      all: h("any"),
      options: [
        { id: "1", name: h("durationDay") },
        { id: "2-3", name: h("durationShort") },
        { id: "4", name: h("durationLong") },
      ],
    },
    {
      name: "price",
      label: t("priceLabel"),
      all: h("any"),
      options: (["low", "mid", "high"] as const).map((id) => ({ id, name: t(id) })),
    },
    {
      name: "month",
      label: h("monthLabel"),
      all: h("any"),
      options: months.map((id) => ({ id, name: Number(id.slice(5)) + "/" + id.slice(0, 4) })),
    },
  ];
  return (
    <form
      role="search"
      className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-[1.3fr_repeat(4,minmax(0,1fr))_auto] lg:items-end"
    >
      {sortOption && <input type="hidden" name="sort" value={sortOption} />}
      <div className="grid gap-2">
        <Label htmlFor={id + "-keyword"}>{t("searchLabel")}</Label>
        <Input
          id={id + "-keyword"}
          type="search"
          name="keyword"
          defaultValue={filters.keyword}
          maxLength={100}
          placeholder={t("keywordHint")}
          className="h-11.5"
        />
      </div>
      {fields
        .filter((field) => !fixedDestination || field.name !== "destination")
        .map((field) => (
          <div key={field.name} className="grid min-w-0 gap-2">
            <Label htmlFor={id + field.name}>{field.label}</Label>
            <NativeSelect className="w-full" name={field.name} id={id + field.name} defaultValue={filters[field.name]}>
              <NativeSelectOption value="">{field.all}</NativeSelectOption>
              {field.options.map(({ id, name }) => (
                <NativeSelectOption key={id} value={id}>
                  {name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        ))}
      <Button type="submit" className="h-11.5 self-end">
        {t("submit")}
      </Button>
    </form>
  );
}

export function TourSearchForm(props: FilterProps) {
  const t = useTranslations("tours");
  const count = Object.entries(props.filters).filter(
    ([key, value]) => value && !(key === "destination" && props.fixedDestination),
  ).length;
  const fields = <FilterFields key={JSON.stringify(props.filters)} {...props} />;
  return (
    <div className="space-y-2">
      <Panel className="hidden md:block">{fields}</Panel>
      <details className="group rounded-lg border bg-card md:hidden">
        <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 font-semibold">
          <SlidersHorizontal aria-hidden="true" className="size-4" />
          {t("filters")}
          {count > 0 && ` (${count})`}
          <ChevronDown aria-hidden="true" className="ml-auto size-4 group-open:rotate-180" />
        </summary>
        {fields}
      </details>
      {count > 0 && (
        <Link
          href={props.fixedDestination ? "/destinations/" + props.fixedDestination : "/tours"}
          className="inline-block text-sm font-medium text-primary underline"
        >
          {t("reset")}
        </Link>
      )}
    </div>
  );
}
