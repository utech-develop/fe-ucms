import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { BookingCreatePage } from "@/features/bookings";
import { PageContainer } from "@/layouts";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bookings");
  return { title: t("newTitle"), robots: { index: false } };
}

export default function Page() {
  return (
    <PageContainer>
      <BookingCreatePage />
    </PageContainer>
  );
}
