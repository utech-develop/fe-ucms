import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { BookingEditPage } from "@/features/bookings";
import { PageContainer } from "@/layouts";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bookings");
  return { title: t("title"), robots: { index: false } };
}

export default async function Page({ params }: PageProps<"/[locale]/account/bookings/[id]/edit">) {
  const { id } = await params;
  return (
    <PageContainer>
      <BookingEditPage id={id} />
    </PageContainer>
  );
}
