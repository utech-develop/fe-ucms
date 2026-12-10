import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { UiKitPage } from "@/features/ui-kit";
import { getServerEnv } from "@/shared/config/env.server";

export const metadata: Metadata = { title: "UI kit", robots: { index: false } };

/** Component catalogue for developers. Not served in production. */
export default function Page() {
  if (getServerEnv().APP_ENV === "production") notFound();
  return <UiKitPage />;
}
