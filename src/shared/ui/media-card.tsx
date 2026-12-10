import type { ReactNode } from "react";

import { Link } from "@/shared/i18n/navigation";
import { cn } from "@/shared/utils/cn";

import { Tag } from "./tag";

type MediaCardProps = {
  /** Picture area (16:10): an `<img>` or a `Scene`. */
  media: ReactNode;
  /** Label over the picture's top-left corner. */
  tag?: string;
  /** Whole card links here. Without it the card is an `<article>`. */
  href?: string;
  /** Id of the card's heading, for the article's accessible name. */
  labelledBy?: string;
  className?: string;
  children: ReactNode;
};

const frame =
  "flex h-full flex-col overflow-hidden rounded-lg border bg-card text-card-foreground no-underline transition-shadow";

/** Picture on top, content below: tours, guides, destinations. */
export function MediaCard({ media, tag, href, labelledBy, className, children }: MediaCardProps) {
  const content = (
    <>
      <div className="relative aspect-[16/10] overflow-hidden">
        {media}
        {tag ? <Tag className="absolute top-3 left-3">{tag}</Tag> : null}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">{children}</div>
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

export function MediaCardTitle({ id, children, className }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <h3 id={id} className={cn("text-lg leading-[1.3] font-bold", className)}>
      {children}
    </h3>
  );
}

/** Bottom strip of a card, ruled with a dashed line: next departure and price. */
export function MediaCardFooter({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("mt-auto flex items-end justify-between gap-2 border-t border-dashed border-input pt-3", className)}
    >
      {children}
    </div>
  );
}
