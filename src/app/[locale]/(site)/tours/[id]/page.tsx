import type { Metadata } from "next";
import { TourDetailPage, toursServerApi } from "@/features/tours";
import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";
type Props = PageProps<"/[locale]/tours/[id]">;
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;
  const tour = await toursServerApi.detail(id);
  return tour
    ? { title: tour.name, description: tour.summary, alternates: localizedAlternates("/tours/" + id, locale) }
    : {};
}
export default async function Page({ params }: Props) {
  const { id } = await params;
  return (
    <PageContainer>
      <TourDetailPage id={id} />
    </PageContainer>
  );
}
