import type { ReactNode } from "react";

import { Link } from "@/shared/i18n/navigation";
import { cn } from "@/shared/utils/cn";

type ListRowProps = {
  media: ReactNode;
  /** Right column, split from the body by a dashed rule: dates and price. */
  aside: ReactNode;
  href?: string;
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

const frame =
  "grid overflow-hidden rounded-lg border bg-card text-card-foreground no-underline min-[901px]:grid-cols-[220px_minmax(0,1fr)_200px]";

/** Wide result row: picture, details, price column. Stacks under 900px. */
export function ListRow({ media, aside, href, labelledBy, className, children }: ListRowProps) {
  const content = (
    <>
      <div className="relative aspect-[16/8] min-[901px]:aspect-auto min-[901px]:min-h-[170px]">{media}</div>
      <div className="flex flex-col gap-2 p-[18px]">{children}</div>
      <div className="flex items-center justify-between gap-2.5 border-t border-dashed border-input p-[18px] text-left min-[901px]:flex-col min-[901px]:items-end min-[901px]:border-t-0 min-[901px]:border-l min-[901px]:text-right">
        {aside}
      </div>
    </>
  );
  if (href) {
    return (
      <Link href={href} aria-labelledby={labelledBy} className={cn(frame, "hover:shadow-md", className)}>
        {content}
      </Link>
    );
  }
  return (
    <article aria-labelledby={labelledBy} className={cn(frame, className)}>
      {content}
    </article>
  );
}
