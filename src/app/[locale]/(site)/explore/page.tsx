import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";
import { MapPage, exploreCatalog } from "@/features/explore";
import { getServerEnv } from "@/shared/config/env.server";
export async function generateMetadata({ params }: PageProps<"/[locale]/explore">) {
  const t = await getTranslations("exploration");
  return { title: t("map"), alternates: localizedAlternates("/explore", (await params).locale) };
}
export default async function Page() {
  const data = await exploreCatalog();
  return (
    <PageContainer>
      <MapPage
        places={data.places}
        scores={data.players.map((p) => ({ score: p.all, last: p.last }))}
        outline={data.outline}
        demo={getServerEnv().APP_ENV === "dev"}
      />
    </PageContainer>
  );
}
