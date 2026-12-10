import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { LoginPage } from "@/features/auth";
import { MOCK_CREDENTIALS } from "@/mock-data/users.server";
import { getServerEnv } from "@/shared/config/env.server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("auth.login");
  return { title: t("metaTitle"), robots: { index: false } };
}

export default async function Page() {
  const t = await getTranslations("auth.login");
  // Sign-in only works with the mock accounts; show the demo one outside production.
  const hint = getServerEnv().APP_ENV === "production" ? undefined : t("mockHint", MOCK_CREDENTIALS);
  return <LoginPage hint={hint} />;
}
