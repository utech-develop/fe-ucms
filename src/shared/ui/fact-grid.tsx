import type { CSSProperties, ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export type Fact = { label: string; value: ReactNode };

/** Boxed row of key facts: duration, departure city, transport, type. Two columns on phones. */
export function FactGrid({ items, className }: { items: Fact[]; className?: string }) {
  return (
    <dl
      style={{ "--fact-columns": items.length } as CSSProperties}
      className={cn(
        "m-0 grid grid-cols-2 overflow-hidden rounded-lg border min-[601px]:grid-cols-[repeat(var(--fact-columns),minmax(0,1fr))]",
        className,
      )}
    >
      {items.map((item) => (
        <div
          key={item.label}
          className="border-t border-l px-3.5 py-3 max-[600px]:odd:border-l-0 max-[600px]:nth-[-n+2]:border-t-0 min-[601px]:border-t-0 min-[601px]:first:border-l-0"
        >
          <dt className="text-[13px] text-muted-foreground">{item.label}</dt>
          <dd className="m-0 font-bold">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Label on the left, value on the right: a booking summary. */
export function KeyValueList({ items, className }: { items: Fact[]; className?: string }) {
  return (
    <dl className={cn("m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[15px]", className)}>
      {items.map((item) => (
        <div key={item.label} className="contents">
          <dt className="text-muted-foreground">{item.label}</dt>
          <dd className="m-0 text-right tabular-nums">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
