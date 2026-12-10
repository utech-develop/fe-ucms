"use client";

import type { ReactNode } from "react";

import { Link, usePathname } from "@/shared/i18n/navigation";
import { cn } from "@/shared/utils/cn";

/** Header link that marks itself as the current page (also for screen readers). */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "border-b-2 border-transparent py-2.5 font-medium whitespace-nowrap text-foreground no-underline",
        active && "border-primary text-primary",
      )}
    >
      {children}
    </Link>
  );
}
