import type { ComponentProps } from "react";

import { cn } from "@/shared/utils/cn";

/** Small label on top of a picture: tour type, guide category. */
export function Tag({ className, ...props }: ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "inline-block rounded bg-card px-[9px] py-[3px] text-[13px] leading-normal font-semibold text-foreground",
        className,
      )}
      {...props}
    />
  );
}
