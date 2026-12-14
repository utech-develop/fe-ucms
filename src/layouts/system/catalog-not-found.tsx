import { getTranslations } from "next-intl/server";
import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { StatusPage } from "./status-page";
export async function CatalogNotFound({ section }: { section: "tours" | "guides" | "destinations" | "operators" }) {
  const [t, nav] = await Promise.all([getTranslations("errors.notFound"), getTranslations("nav")]);
  return (
    <StatusPage
      code="404"
      title={t("title")}
      description={t("description")}
      actions={
        <Button asChild>
          <Link href={"/" + section}>{nav(section)}</Link>
        </Button>
      }
    />
  );
}
