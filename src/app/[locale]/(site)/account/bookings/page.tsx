import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";

import { BookingsListPage } from "@/features/bookings";
import { PageContainer } from "@/layouts";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bookings");
  return { title: t("title"), robots: { index: false } };
}

export default function Page() {
  return (
    <PageContainer>
      <Suspense>
        <BookingsListPage />
      </Suspense>
    </PageContainer>
  );
}
