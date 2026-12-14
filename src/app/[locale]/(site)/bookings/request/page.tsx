import { getTranslations } from "next-intl/server";
import { PageContainer } from "@/layouts";
import { RequestPage } from "@/features/bookings";
export async function generateMetadata() {
  const t = await getTranslations("reservation");
  return { title: t("request"), robots: { index: false } };
}
export default async function Page({ searchParams }: PageProps<"/[locale]/bookings/request">) {
  return (
    <PageContainer>
      <RequestPage params={await searchParams} />
    </PageContainer>
  );
}
