import type { ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export type TimelineStop = {
  title: ReactNode;
  /** Times within the stop: ["07:30", "Đón khách tại phố cổ"]. */
  entries?: { time: string; text: ReactNode }[];
};

/** Numbered stops joined by a line: a day-by-day itinerary. */
export function Timeline({ stops, className }: { stops: TimelineStop[]; className?: string }) {
  return (
    <ol className={cn("m-0 list-none p-0", className)}>
      {stops.map((stop, index) => (
        <li
          key={index}
          className="relative grid grid-cols-[28px_minmax(0,1fr)] gap-3.5 pb-[22px] before:absolute before:top-[26px] before:bottom-0 before:left-[13px] before:w-0.5 before:bg-primary last:before:hidden"
        >
          <span
            aria-hidden="true"
            className="flex size-7 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-primary-foreground"
          >
            {index + 1}
          </span>
          <div>
            <b className="text-lg">{stop.title}</b>
            {stop.entries?.length ? (
              <ul className="m-0 mt-2 flex list-none flex-col gap-1 p-0">
                {stop.entries.map((entry, entryIndex) => (
                  <li key={entryIndex} className="grid grid-cols-[56px_minmax(0,1fr)] gap-2 text-[15px]">
                    <span className="text-muted-foreground tabular-nums">{entry.time}</span>
                    <span>{entry.text}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
