import type { Metadata } from "next";

import { HomePage } from "@/features/home";
import { localizedAlternates } from "@/shared/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: localizedAlternates("/", locale) };
}

export default function Page() {
  return <HomePage />;
}
