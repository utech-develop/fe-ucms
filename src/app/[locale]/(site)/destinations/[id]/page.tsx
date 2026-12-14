import { DirectoryDetail, directoryItem } from "@/features/home";
import { ToursListPage } from "@/features/tours";
import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";
type Props = PageProps<"/[locale]/destinations/[id]">;
export async function generateMetadata({ params }: Props) {
  const { locale, id } = await params;
  const item = await directoryItem("destinations", id);
  return item
    ? {
        title: "title" in item ? item.title : item.name,
        alternates: localizedAlternates("/destinations/" + id, locale),
      }
    : {};
}
export default async function Page({ params, searchParams }: Props) {
  return (
    <PageContainer>
      <DirectoryDetail kind="destinations" id={(await params).id} />
      <ToursListPage destination={(await params).id} searchParams={searchParams} />
    </PageContainer>
  );
}
