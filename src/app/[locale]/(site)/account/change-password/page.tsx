import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { ChangePasswordPage } from "@/features/auth";
import { PageContainer } from "@/layouts";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("auth.changePassword");
  return { title: t("metaTitle"), robots: { index: false } };
}

export default function Page() {
  return (
    <PageContainer>
      <ChangePasswordPage />
    </PageContainer>
  );
}
