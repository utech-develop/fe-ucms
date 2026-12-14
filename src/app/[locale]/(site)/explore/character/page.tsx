import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";
import { CharacterPage } from "@/features/explore";
export async function generateMetadata({ params }: PageProps<"/[locale]/explore/character">) {
  const t = await getTranslations("exploration");
  return { title: t("character"), alternates: localizedAlternates("/explore/character", (await params).locale) };
}
export default async function Page() {
  return (
    <PageContainer>
      <CharacterPage />
    </PageContainer>
  );
}
