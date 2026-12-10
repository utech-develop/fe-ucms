import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { PageContainer } from "@/layouts";
import { localizedAlternates } from "@/shared/i18n/metadata";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations("privacy");
  return { title: t("title"), alternates: localizedAlternates("/privacy", locale) };
}

export default async function PrivacyPage() {
  const t = await getTranslations("privacy");
  const sections = [
    ["collectTitle", "collectBody"],
    ["purposeTitle", "purposeBody"],
    ["rightsTitle", "rightsBody"],
  ] as const;
  return (
    <PageContainer>
      <article className="max-w-3xl space-y-6">
        <h1 className="font-heading text-3xl font-bold">{t("title")}</h1>
        <p className="rounded-lg border border-dashed p-3 text-sm text-muted-foreground">{t("draftNotice")}</p>
        {sections.map(([title, body]) => (
          <section key={title} className="space-y-2">
            <h2 className="font-heading text-xl font-semibold">{t(title)}</h2>
            <p className="text-muted-foreground">{t(body)}</p>
          </section>
        ))}
      </article>
    </PageContainer>
  );
}
