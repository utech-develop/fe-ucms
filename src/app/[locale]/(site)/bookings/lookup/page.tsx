import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/layouts";
import { LookupPage } from "@/features/bookings";
export async function generateMetadata() {
  const t = await getTranslations("reservation");
  return { title: t("lookup"), robots: { index: false } };
}
export default async function Page() {
  return (
    <PageContainer>
      <LookupPage />
    </PageContainer>
  );
}
