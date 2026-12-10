import { SiteLayout } from "@/layouts";

export default function Layout({ children }: LayoutProps<"/[locale]">) {
  return <SiteLayout>{children}</SiteLayout>;
}
