import { getTranslations } from "next-intl/server";
import { ProfilePage } from "@/features/auth";
import { PageContainer } from "@/layouts";
export async function generateMetadata() {
  return { title: (await getTranslations("profile"))("title"), robots: { index: false } };
}
export default function Page() {
  return (
    <PageContainer>
      <ProfilePage />
    </PageContainer>
  );
}
