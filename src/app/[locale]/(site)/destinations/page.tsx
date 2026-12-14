import { getTranslations } from "next-intl/server";
import { DirectoryPage } from "@/features/home";
import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";
type Props = PageProps<"/[locale]/destinations">;
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  const t = await getTranslations("directory");
  return { title: t("destinations"), alternates: localizedAlternates("/destinations", locale) };
}
export default async function Page({ searchParams }: Props) {
  const { category } = await searchParams;
  return (
    <PageContainer>
      <DirectoryPage kind="destinations" category={typeof category === "string" ? category : undefined} />
    </PageContainer>
  );
}
