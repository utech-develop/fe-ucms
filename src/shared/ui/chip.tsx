import { Slot } from "radix-ui";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

const chipClass =
  "inline-flex min-h-[38px] cursor-pointer items-center rounded-full border border-input bg-card px-3 py-[7px] text-sm font-semibold text-foreground no-underline hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-primary-foreground aria-[current=true]:border-primary aria-[current=true]:bg-primary aria-[current=true]:text-primary-foreground";

type ChipProps = ComponentProps<"button"> & {
  /** Selected. On a button it sets `aria-pressed`; with `asChild` (a link) it sets `aria-current`. */
  selected?: boolean;
  asChild?: boolean;
};

/**
 * Pill-shaped filter choice. Use a button for client-side filters, or
 * `asChild` with a `Link` for filters kept in the URL (works without JavaScript).
 */
export function Chip({ selected = false, asChild = false, className, type, ...props }: ChipProps) {
  if (asChild) {
    return <Slot.Root aria-current={selected ? "true" : undefined} className={cn(chipClass, className)} {...props} />;
  }
  return <button type={type ?? "button"} aria-pressed={selected} className={cn(chipClass, className)} {...props} />;
}

/** Wrapping row of chips with a group name for screen readers. */
export function ChipGroup({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div role="group" aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {children}
    </div>
  );
}
