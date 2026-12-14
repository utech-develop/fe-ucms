import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { SignInPreview } from "@/features/auth";
import { safeCallbackUrl } from "@/shared/auth";
import { localizePath } from "@/shared/i18n/routing";
import { getServerEnv } from "@/shared/config/env.server";
export async function generateMetadata() {
  return { title: (await getTranslations("authPreview"))("title"), robots: { index: false } };
}
export default async function Page({ params, searchParams }: PageProps<"/[locale]/login/preview">) {
  if (getServerEnv().APP_ENV !== "dev") notFound();
  const { callbackUrl } = await searchParams;
  return (
    <SignInPreview
      callbackUrl={safeCallbackUrl(
        typeof callbackUrl === "string" ? callbackUrl : null,
        localizePath("/", (await params).locale),
      )}
    />
  );
}
