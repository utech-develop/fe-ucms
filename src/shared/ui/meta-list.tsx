import { Children, type ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

/** Row of short facts in muted text: "3 ngày 2 đêm · Từ Hà Nội · Xe giường nằm". */
export function MetaList({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ul className={cn("m-0 flex list-none flex-wrap gap-x-3.5 gap-y-1 p-0 text-sm text-muted-foreground", className)}>
      {Children.toArray(children).map((child, index) => (
        <li key={index}>{child}</li>
      ))}
    </ul>
  );
}
