import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/layouts";
import { SentPage } from "@/features/bookings";
export async function generateMetadata() {
  const t = await getTranslations("reservation");
  return { title: t("sent"), robots: { index: false } };
}
export default async function Page() {
  return (
    <PageContainer>
      <SentPage />
    </PageContainer>
  );
}
