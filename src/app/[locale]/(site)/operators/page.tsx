import { getTranslations } from "next-intl/server";
import { DirectoryPage } from "@/features/home";
import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";
type Props = PageProps<"/[locale]/operators">;
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("directory");
  return { title: t("operators"), alternates: localizedAlternates("/operators", locale) };
}
export default async function Page({ searchParams }: Props) {
  const { category } = await searchParams;
  return (
    <PageContainer>
      <DirectoryPage kind="operators" category={typeof category === "string" ? category : undefined} />
    </PageContainer>
  );
}
