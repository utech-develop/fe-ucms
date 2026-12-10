import { useTranslations } from "next-intl";

import { Badge } from "@/shared/ui/badge";
import { cn } from "@/shared/utils/cn";

import type { BookingStatus } from "../types/booking";

const STYLES: Record<BookingStatus, string> = {
  pending: "border-amber-300 bg-amber-50 text-amber-800",
  confirmed: "border-emerald-300 bg-emerald-50 text-emerald-800",
  completed: "border-sky-300 bg-sky-50 text-sky-800",
  cancelled: "border-border bg-muted text-muted-foreground",
};

export function BookingStatusBadge({ status }: { status: BookingStatus }) {
  const t = useTranslations("bookings.status");
  return (
    <Badge variant="outline" className={cn("font-medium", STYLES[status])}>
      {t(status)}
    </Badge>
  );
}
