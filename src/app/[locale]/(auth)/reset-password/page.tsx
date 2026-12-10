import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ResetPasswordPage } from "@/features/auth";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("auth.reset");
  return { title: t("metaTitle"), robots: { index: false } };
}

export default function Page() {
  return <ResetPasswordPage />;
}
