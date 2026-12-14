import { getTranslations } from "next-intl/server";
import { Suspense, type ReactNode } from "react";

import { siteConfig } from "@/shared/config/site";
import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";
import { TextLink } from "@/shared/ui/text-link";

import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { NavLink } from "./nav-link";
import { UserMenu } from "./user-menu";

async function SiteHeader() {
  const t = await getTranslations("nav");
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="site-wrap flex min-h-16 flex-wrap items-center gap-x-5 gap-y-2 max-[760px]:justify-between max-[760px]:gap-x-1 max-[760px]:pt-2">
        <Logo label={t("homeLabel")} />
        <nav
          aria-label={t("main")}
          className="flex flex-1 scrollbar-none gap-x-5.5 gap-y-1 overflow-x-auto max-[760px]:order-3 max-[760px]:basis-full"
        >
          <NavLink href="/tours">{t("tours")}</NavLink>
          <NavLink href="/destinations">{t("destinations")}</NavLink>
          <NavLink href="/explore">{t("explore")}</NavLink>
          <NavLink href="/guides">{t("guides")}</NavLink>
          <NavLink href="/operators">{t("operators")}</NavLink>
        </nav>
        <div className="flex items-center gap-1 sm:gap-2">
          <Button asChild variant="outline" size="xl" className="max-[760px]:h-10 max-[760px]:px-3.5">
            <Link href="/bookings/lookup" aria-label={t("lookupBooking")}>
              <span className="sm:hidden">{t("lookupShort")}</span>
              <span className="hidden sm:inline">{t("lookupBooking")}</span>
            </Link>
          </Button>
          <Suspense>
            <LanguageSwitcher />
          </Suspense>
          <Suspense>
            <UserMenu />
          </Suspense>
        </div>
      </div>
    </header>
  );
}

async function SiteFooter() {
  const t = await getTranslations("footer");
  return (
    <footer className="border-t bg-card text-muted-foreground">
      <div className="site-wrap grid gap-6 py-10 min-[761px]:grid-cols-[2fr_1fr_1fr]">
        <div>
          <b className="text-foreground">{siteConfig.name}</b>
          <p className="mt-2 max-w-[36em] text-sm">{t("about")}</p>
          <p className="mt-2 text-sm">{t("copyright", { year: new Date().getFullYear() })}</p>
        </div>
        <div className="flex flex-col gap-1.5 text-sm">
          <b className="text-foreground">{t("explore")}</b>
          <TextLink href="/tours">{t("allTours")}</TextLink>
        </div>
        <div className="flex flex-col gap-1.5 text-sm">
          <b className="text-foreground">{t("support")}</b>
          <span>{t("hotline", { phone: siteConfig.hotline })}</span>
          <TextLink href="/bookings/lookup">{t("lookupBooking")}</TextLink>
          <TextLink href="/privacy">{t("privacy")}</TextLink>
        </div>
      </div>
    </footer>
  );
}

/** Public layout: header, content, footer. */
export async function SiteLayout({ children }: { children: ReactNode }) {
  const t = await getTranslations("nav");
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only z-50 rounded-md bg-primary px-3 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        {t("skipToContent")}
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

/** Width and padding shared by inner pages. */
export function PageContainer({ children }: { children: ReactNode }) {
  return <div className="site-wrap space-y-6 py-8 sm:py-10">{children}</div>;
}
