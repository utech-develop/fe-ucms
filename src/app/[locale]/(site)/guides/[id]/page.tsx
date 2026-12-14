import { DirectoryDetail, directoryItem } from "@/features/home";
import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";
type Props = PageProps<"/[locale]/guides/[id]">;
export async function generateMetadata({ params }: Props) {
  const { locale, id } = await params;
  const item = await directoryItem("guides", id);
  return item
    ? { title: "title" in item ? item.title : item.name, alternates: localizedAlternates("/guides/" + id, locale) }
    : {};
}
export default async function Page({ params }: Props) {
  return (
    <PageContainer>
      <DirectoryDetail kind="guides" id={(await params).id} />
    </PageContainer>
  );
}
