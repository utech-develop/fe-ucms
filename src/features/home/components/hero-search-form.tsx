import { useLocale, useTranslations } from "next-intl";

import { getPathname } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { NativeSelect, NativeSelectOption } from "@/shared/ui/native-select";
import { SearchableSelect } from "@/shared/ui/searchable-select";

import { HOME_DURATIONS, type HomeDestination } from "../types/home";

type Props = {
  destinations: HomeDestination[];
  months: { value: string; month: number; year: number }[];
};

/** One cell of the ticket stub: small caption above a borderless select. */
const fieldClass =
  "flex flex-col gap-1.5 border-input px-4 py-3 text-[13px] font-semibold text-muted-foreground max-[760px]:border-b max-[760px]:border-dashed min-[761px]:border-r min-[761px]:border-dashed";

/**
 * Plain GET form to the tour list, shaped like a ticket stub. Works without
 * JavaScript and the result URL can be shared.
 */
export function HeroSearchForm({ destinations, months }: Props) {
  const t = useTranslations("home");
  const locale = useLocale();

  return (
    <form
      method="get"
      action={getPathname({ href: "/tours", locale })}
      aria-label={t("searchLabel")}
      className="grid overflow-hidden rounded-lg border bg-card text-foreground shadow-[0_12px_32px_rgba(19,36,27,0.10)] min-[761px]:grid-cols-[1.3fr_1fr_1fr_auto]"
    >
      <label className={fieldClass}>
        {t("destinationLabel")}
        <SearchableSelect variant="plain" name="destination" defaultValue="" className="w-full">
          <NativeSelectOption value="">{t("allDestinations")}</NativeSelectOption>
          {destinations.map((destination) => (
            <NativeSelectOption key={destination.id} value={destination.id}>
              {destination.name}
            </NativeSelectOption>
          ))}
        </SearchableSelect>
      </label>
      <label className={fieldClass}>
        {t("monthLabel")}
        <NativeSelect variant="plain" name="month" defaultValue="" className="w-full">
          <NativeSelectOption value="">{t("any")}</NativeSelectOption>
          {months.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {t("monthOption", { month: option.month, year: option.year })}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </label>
      <label className={fieldClass}>
        {t("durationLabel")}
        <NativeSelect variant="plain" name="duration" defaultValue="" className="w-full">
          <NativeSelectOption value="">{t("any")}</NativeSelectOption>
          {HOME_DURATIONS.map((option) => (
            <NativeSelectOption key={option.value} value={option.value}>
              {t(option.label)}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </label>
      {/* Square edge: the button is the stub's last cell. */}
      <Button type="submit" size="xl" className="h-auto min-h-11 rounded-none px-7 max-[760px]:min-h-13">
        {t("submit")}
      </Button>
    </form>
  );
}
