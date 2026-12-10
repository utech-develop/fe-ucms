import type { ReactNode } from "react";

import { Link } from "@/shared/i18n/navigation";
import { cn } from "@/shared/utils/cn";

type OverlayTileProps = {
  href: string;
  media: ReactNode;
  title: string;
  subtitle?: string;
  className?: string;
};

/** Tall picture (3:4) with the title on a dark fade: popular destinations. */
export function OverlayTile({ href, media, title, subtitle, className }: OverlayTileProps) {
  return (
    <Link
      href={href}
      className={cn(
        "relative flex aspect-[3/4] items-end overflow-hidden rounded-lg text-white no-underline",
        className,
      )}
    >
      <div className="absolute inset-0">
        {media}
        <div className="absolute inset-0 bg-linear-to-b from-transparent from-45% to-foreground/85" />
      </div>
      <span className="relative p-3.5 text-[17px] leading-tight font-bold">
        {title}
        {subtitle ? <small className="block text-[13px] font-medium opacity-85">{subtitle}</small> : null}
      </span>
    </Link>
  );
}
