import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

type PanelProps = ComponentProps<"section"> & {
  /** Stays in view while the page scrolls (booking box, filters). */
  sticky?: boolean;
  /** Soft shadow for the main action box. */
  elevated?: boolean;
};

/**
 * White box with a border. Compose with `PanelHeader`, `PanelMedia` and
 * `PanelBody`: booking box, filter sidebar, booking summary, ticket.
 */
export function Panel({ sticky, elevated, className, ...props }: PanelProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-lg border bg-card text-card-foreground",
        sticky && "min-[961px]:sticky min-[961px]:top-[84px]",
        elevated && "shadow-[0_12px_30px_rgba(11,59,38,0.08)]",
        className,
      )}
      {...props}
    />
  );
}

/** Tinted top part: price in the booking box, code on a ticket. */
export function PanelHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("flex flex-col gap-2 border-b bg-accent p-[18px] text-foreground", className)} {...props} />
  );
}

export function PanelMedia({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("relative h-[140px] overflow-hidden", className)}>{children}</div>;
}

type PanelBodyProps = ComponentProps<"div"> & {
  /** `dashed`: torn-ticket line between header and body. */
  divider?: "none" | "dashed";
};

export function PanelBody({ divider = "none", className, ...props }: PanelBodyProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3.5 p-[18px]",
        divider === "dashed" && "-mt-px border-t-2 border-dashed border-input",
        className,
      )}
      {...props}
    />
  );
}
