import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Logo } from "@/layouts/site/logo";

/** Centered card for login, forgot and reset password. */
export async function AuthLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("nav");
  return (
    <main id="main" className="flex min-h-dvh flex-col items-center justify-center gap-8 bg-hero px-4 py-12">
      <Logo suffix={t("brandSuffix")} label={t("homeLabel")} />
      <div className="w-full max-w-md rounded-2xl border bg-card p-6 shadow-sm sm:p-8">{children}</div>
    </main>
  );
}
