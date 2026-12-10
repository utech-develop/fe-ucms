import { useLocale, useTranslations } from "next-intl";

import { formatCurrency } from "@/shared/utils/format";
import { cn } from "@/shared/utils/cn";

const SIZES = { sm: "text-xl", md: "text-[22px]", lg: "text-[26px]" } as const;

type PriceProps = {
  amount: number;
  /** Shows "from" above the amount (lowest price of several departures). */
  from?: boolean;
  /** sm 20px (cards), md 22px (list rows), lg 26px (booking box). */
  size?: keyof typeof SIZES;
  className?: string;
};

/** Amount in VND, bold and tabular, with an optional "from" caption. */
export function Price({ amount, from, size = "sm", className }: PriceProps) {
  const t = useTranslations("ui");
  const locale = useLocale();
  return (
    <span className={cn("inline-flex flex-col", className)}>
      {from ? <span className="text-sm text-muted-foreground">{t("priceFrom")}</span> : null}
      <b className={cn("whitespace-nowrap tabular-nums", SIZES[size])}>{formatCurrency(amount, locale)}</b>
    </span>
  );
}

/** "Tạm tính ............ 6.580.000 ₫" under a dashed rule. */
export function PriceTotal({ label, amount, className }: { label: string; amount: number; className?: string }) {
  const locale = useLocale();
  return (
    <div className={cn("flex items-baseline justify-between border-t border-dashed border-input pt-3", className)}>
      <span>{label}</span>
      <b className="text-2xl whitespace-nowrap tabular-nums">{formatCurrency(amount, locale)}</b>
    </div>
  );
}
