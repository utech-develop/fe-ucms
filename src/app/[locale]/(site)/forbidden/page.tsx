import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { StatusPage } from "@/layouts";
import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("errors.forbidden");
  return { title: t("title"), robots: { index: false } };
}

export default async function ForbiddenPage() {
  const t = await getTranslations("errors.forbidden");
  return (
    <StatusPage
      code="403"
      title={t("title")}
      description={t("description")}
      actions={
        <Button asChild>
          <Link href="/">{t("backHome")}</Link>
        </Button>
      }
    />
  );
}
