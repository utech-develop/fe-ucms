import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";
import { RankingPage, exploreCatalog } from "@/features/explore";
export async function generateMetadata({ params }: PageProps<"/[locale]/explore/ranking">) {
  const t = await getTranslations("exploration");
  return { title: t("ranking"), alternates: localizedAlternates("/explore/ranking", (await params).locale) };
}
export default async function Page() {
  const data = await exploreCatalog();
  return (
    <PageContainer>
      <RankingPage players={data.players} places={data.places} />
    </PageContainer>
  );
}
