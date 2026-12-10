"use client";

import { useTranslations } from "next-intl";
import { useSyncExternalStore } from "react";

import { Link } from "@/shared/i18n/navigation";
import { Button } from "@/shared/ui/button";

export const CONSENT_COOKIE = "cookie_consent";
export type ConsentLevel = "all" | "necessary";

const MAX_AGE_SECONDS = 180 * 24 * 60 * 60;
const listeners = new Set<() => void>();

function readConsent(): ConsentLevel | null {
  const match = document.cookie.match(new RegExp(`(?:^|; )${CONSENT_COOKIE}=(all|necessary)`));
  return (match?.[1] as ConsentLevel | undefined) ?? null;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function setConsent(level: ConsentLevel) {
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${CONSENT_COOKIE}=${level}; Max-Age=${MAX_AGE_SECONDS}; Path=/; SameSite=Lax${secure}`;
  listeners.forEach((listener) => listener());
}

/**
 * The user's cookie choice (Decree 13/2023 on personal data). Load analytics
 * or marketing scripts only when this returns "all".
 */
export function useCookieConsent(): ConsentLevel | null | undefined {
  // `undefined` on the server, so the banner does not flash during hydration.
  return useSyncExternalStore(subscribe, readConsent, () => undefined);
}

export function CookieConsent() {
  const t = useTranslations("cookieConsent");
  const consent = useCookieConsent();
  if (consent !== null) return null;

  return (
    <section
      aria-label={t("title")}
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-3xl rounded-xl border bg-card p-4 shadow-lg sm:flex sm:items-center sm:gap-4"
    >
      <p className="text-sm text-muted-foreground">
        {t("message")}{" "}
        <Link href="/privacy" className="font-medium text-primary underline underline-offset-4">
          {t("learnMore")}
        </Link>
      </p>
      <div className="mt-3 flex shrink-0 gap-2 sm:mt-0">
        <Button variant="outline" onClick={() => setConsent("necessary")}>
          {t("necessaryOnly")}
        </Button>
        <Button onClick={() => setConsent("all")}>{t("acceptAll")}</Button>
      </div>
    </section>
  );
}
