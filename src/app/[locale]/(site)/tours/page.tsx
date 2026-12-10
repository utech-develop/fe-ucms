import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ToursListPage } from "@/features/tours";
import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/tours">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("tours");
  return {
    title: t("title"),
    description: t("description"),
    // Filtered and paged views share the canonical of the full list.
    alternates: localizedAlternates("/tours", locale),
  };
}

export default function Page({ searchParams }: PageProps<"/[locale]/tours">) {
  return (
    <PageContainer>
      <ToursListPage searchParams={searchParams} />
    </PageContainer>
  );
}
