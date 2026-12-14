import { useTranslations } from "next-intl";

import { Link } from "@/shared/i18n/navigation";
import { Monogram } from "@/shared/ui/monogram";
import { VerifiedBadge } from "@/shared/ui/verified-badge";

import type { HomeOperator } from "../types/home";

export function OperatorCard({ operator }: { operator: HomeOperator }) {
  const t = useTranslations("home");
  return (
    <Link
      href={`/operators/${operator.id}`}
      className="flex h-full flex-col gap-2 rounded-lg border bg-card p-[18px] text-card-foreground"
    >
      <Monogram text={operator.shortName} color={operator.brandColor} />
      <h3 className="text-base leading-normal font-bold tracking-normal">{operator.name}</h3>
      <span className="text-sm text-muted-foreground">
        {t("operatorMeta", { city: operator.city, count: operator.tourCount })}
      </span>
      {operator.licenceVerified ? <VerifiedBadge>{t("licenceVerified")}</VerifiedBadge> : null}
    </Link>
  );
}
