"use client";

import { CircleUserRoundIcon, KeyRoundIcon, LogOutIcon, TicketIcon } from "lucide-react";
import { signOut } from "next-auth/react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, useSearchParams } from "next/navigation";

import { useCurrentUser } from "@/shared/auth";
import { Link } from "@/shared/i18n/navigation";
import { localizePath } from "@/shared/i18n/routing";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Skeleton } from "@/shared/ui/skeleton";
import { maskEmail } from "@/shared/utils/format";

export function UserMenu() {
  const t = useTranslations("nav");
  const profile = useTranslations("profile");
  const locale = useLocale();
  const pathname = usePathname();
  const search = useSearchParams().toString();
  const { user, status } = useCurrentUser();

  if (status === "loading") return <Skeleton className="h-8 w-24" />;

  if (!user) {
    return (
      <Button asChild variant="ghost" size="xl" className="px-3 text-primary hover:text-primary">
        <Link href={{ pathname: "/login", query: { callbackUrl: search ? `${pathname}?${search}` : pathname } }}>
          {t("login")}
        </Link>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" aria-label={t("account")}>
          <CircleUserRoundIcon aria-hidden="true" />
          <span className="hidden max-w-40 truncate sm:inline">{user.name}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-60">
        <DropdownMenuLabel className="space-y-0.5">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-xs font-normal text-muted-foreground">{maskEmail(user.email)}</p>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/account/profile">{profile("title")}</Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/bookings">
            <TicketIcon aria-hidden="true" />
            {t("myBookings")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/account/change-password">
            <KeyRoundIcon aria-hidden="true" />
            {t("changePassword")}
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onSelect={() => void signOut({ callbackUrl: localizePath("/", locale) })}>
          <LogOutIcon aria-hidden="true" />
          {t("logout")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
