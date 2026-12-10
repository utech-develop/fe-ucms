import type { Metadata, Viewport } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Be_Vietnam_Pro } from "next/font/google";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { getSiteUrl } from "@/shared/config/site-url.server";
import { routing } from "@/shared/i18n/routing";
import { AppProviders } from "@/shared/providers/app-providers";
import { CookieConsent } from "@/shared/ui/cookie-consent";

import "../globals.css";

// Self-hosted by next/font at build time: no request to Google from the browser.
const fontSans = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#12623f",
};

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale: locale as (typeof routing.locales)[number], namespace: "metadata" });
  return {
    metadataBase: getSiteUrl(),
    // No `alternates` here: each public page sets its own canonical (localizedAlternates).
    title: { default: t("title"), template: t("titleTemplate") },
    description: t("description"),
    openGraph: {
      type: "website",
      siteName: t("title"),
      title: t("title"),
      description: t("description"),
      locale: locale === "vi" ? "vi_VN" : "en_US",
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  // Reading request headers renders every page per request, which the CSP
  // nonce set in `src/proxy.ts` needs.
  await headers();

  return (
    <html lang={locale} className={`${fontSans.variable} h-full antialiased`}>
      <body className="min-h-full">
        <NextIntlClientProvider>
          <AppProviders>
            {children}
            <CookieConsent />
          </AppProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
