"use client";

import { SearchIcon, XIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useEffectEvent, useState } from "react";

import { useDebouncedValue } from "@/shared/hooks/use-debounced-value";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/shared/ui/select";

import { BOOKING_STATUSES, type BookingFilters as Filters } from "../types/booking";

const ALL = "all";

export function BookingFilters({
  value,
  onChange,
  onReset,
}: {
  value: Filters;
  onChange: (patch: Partial<Filters>) => void;
  onReset: () => void;
}) {
  const t = useTranslations("bookings");
  const tc = useTranslations("common");
  const tStatus = useTranslations("bookings.status");
  const [keyword, setKeyword] = useState(value.keyword);
  const debouncedKeyword = useDebouncedValue(keyword);

  // Keep the input in sync when the URL changes (back button, reset).
  const [urlKeyword, setUrlKeyword] = useState(value.keyword);
  if (urlKeyword !== value.keyword) {
    setUrlKeyword(value.keyword);
    setKeyword(value.keyword);
  }

  // Reads the latest `value` and `onChange` without re-running the effect.
  const applyKeyword = useEffectEvent((next: string) => {
    if (next !== value.keyword) onChange({ keyword: next });
  });
  useEffect(() => applyKeyword(debouncedKeyword), [debouncedKeyword]);

  const hasFilters = Boolean(value.keyword || value.status);

  return (
    <div role="search" className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <div className="relative sm:w-80">
        <SearchIcon
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          type="search"
          value={keyword}
          onChange={(event) => setKeyword(event.target.value)}
          placeholder={t("searchPlaceholder")}
          aria-label={t("searchLabel")}
          className="pl-8"
        />
      </div>
      <Select
        value={value.status || ALL}
        onValueChange={(status) => onChange({ status: status === ALL ? "" : status })}
      >
        <SelectTrigger className="sm:w-52" aria-label={t("statusFilter")}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={ALL}>{t("allStatuses")}</SelectItem>
          {BOOKING_STATUSES.map((status) => (
            <SelectItem key={status} value={status}>
              {tStatus(status)}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      {hasFilters ? (
        <Button variant="ghost" onClick={onReset}>
          <XIcon aria-hidden="true" />
          {tc("clear")}
        </Button>
      ) : null}
    </div>
  );
}
