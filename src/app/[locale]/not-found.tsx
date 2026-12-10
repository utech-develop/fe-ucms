import { getTranslations } from "next-intl/server";

import { SiteLayout, StatusPage } from "@/layouts";
import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";

export default async function NotFound() {
  const t = await getTranslations("errors.notFound");
  return (
    <SiteLayout>
      <title>{t("title")}</title>
      <meta name="robots" content="noindex" />
      <StatusPage
        code="404"
        title={t("title")}
        description={t("description")}
        actions={
          <Button asChild>
            <Link href="/">{t("backHome")}</Link>
          </Button>
        }
      />
    </SiteLayout>
  );
}
