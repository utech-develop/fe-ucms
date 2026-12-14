import { Link } from "@/shared/i18n/navigation";
import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { LoginPage } from "@/features/auth";
import { MOCK_CREDENTIALS } from "@/mock-data/users.server";
import { getServerEnv } from "@/shared/config/env.server";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("auth.login");
  return { title: t("metaTitle"), robots: { index: false } };
}

export default async function Page({ searchParams }: PageProps<"/[locale]/login">) {
  const t = await getTranslations("auth.login");
  // Sign-in only works with the mock accounts; show the demo one outside production.
  const hint = getServerEnv().APP_ENV === "production" ? undefined : t("mockHint", MOCK_CREDENTIALS);
  const { callbackUrl } = await searchParams;
  const preview = await getTranslations("authPreview");
  return (
    <>
      <LoginPage hint={hint} />
      {getServerEnv().APP_ENV === "dev" && (
        <Link
          className="mt-3 block text-center text-sm text-primary underline"
          href={{ pathname: "/login/preview", query: typeof callbackUrl === "string" ? { callbackUrl } : {} }}
        >
          {preview("title")}
        </Link>
      )}
    </>
  );
}
