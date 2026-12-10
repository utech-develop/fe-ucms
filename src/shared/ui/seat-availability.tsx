import { useTranslations } from "next-intl";

import { cn } from "@/shared/utils/cn";

/** At or under this many seats the count is highlighted. */
export const LOW_SEATS = 5;

/** "Còn 6 chỗ", highlighted when few are left, "Hết chỗ" at zero. Not colour alone: the text says it. */
export function SeatAvailability({ seatsLeft, className }: { seatsLeft: number; className?: string }) {
  const t = useTranslations("ui");
  if (seatsLeft <= 0) return <span className={cn("text-sm text-muted-foreground", className)}>{t("soldOut")}</span>;
  const low = seatsLeft <= LOW_SEATS;
  return (
    <span
      data-low={low || undefined}
      className={cn("text-sm text-muted-foreground", low && "text-[13px] font-semibold text-warning", className)}
    >
      {t("seatsLeft", { count: seatsLeft })}
    </span>
  );
}
