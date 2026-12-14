import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { BookingCreatePage } from "@/features/bookings";
import { PageContainer } from "@/layouts";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("bookings");
  return { title: t("newTitle"), robots: { index: false } };
}

export default async function Page({ searchParams }: PageProps<"/[locale]/account/bookings/new">) {
  const { tourId, departureDate, adults, children } = await searchParams;
  const initialValues =
    typeof tourId === "string" &&
    typeof departureDate === "string" &&
    typeof adults === "string" &&
    /^([1-9]|1[0-9]|20)$/.test(adults) &&
    typeof children === "string" &&
    /^([0-9]|1[0-9]|20)$/.test(children)
      ? { tourId, departureDate, adults: Number(adults), children: Number(children) }
      : undefined;
  return (
    <PageContainer>
      <BookingCreatePage initialValues={initialValues} />
    </PageContainer>
  );
}
