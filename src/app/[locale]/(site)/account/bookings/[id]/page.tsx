import { getTranslations } from "next-intl/server";
import { MyTripPage } from "@/features/bookings";
import { PageContainer } from "@/layouts";
export async function generateMetadata() {
  const t = await getTranslations("reservation");
  return { title: t("summary"), robots: { index: false } };
}
export default async function Page({ params }: PageProps<"/[locale]/account/bookings/[id]">) {
  return (
    <PageContainer>
      <MyTripPage id={(await params).id} />
    </PageContainer>
  );
}
