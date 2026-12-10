import type { ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

type CalloutProps = {
  title: ReactNode;
  children?: ReactNode;
  /** Button or link on the right; wraps under the text on small screens. */
  action?: ReactNode;
  /** `tint`: green invitation. `warning`: amber, for something the traveller must do. */
  tone?: "tint" | "warning";
  className?: string;
};

export function Callout({ title, children, action, tone = "tint", className }: CalloutProps) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-between gap-4 rounded-lg p-6",
        tone === "tint" ? "bg-accent" : "bg-warning-soft p-3.5",
        className,
      )}
    >
      <div>
        <b className={tone === "tint" ? "text-lg" : undefined}>{title}</b>
        {children ? (
          <div className={cn("mt-1", tone === "tint" ? "text-muted-foreground" : "text-sm")}>{children}</div>
        ) : null}
      </div>
      {action}
    </div>
  );
}
