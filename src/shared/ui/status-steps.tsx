import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

export type StatusStep = { label: string; /** Shown under the current step only. */ hint?: ReactNode };

/**
 * Vertical progress: steps before `current` are done (filled dot), `current`
 * is a ring and bold, later ones are empty. State is also given in words for
 * screen readers, not by the dot alone.
 */
export function StatusSteps({
  steps,
  current,
  className,
}: {
  steps: StatusStep[];
  current: number;
  className?: string;
}) {
  const t = useTranslations("ui");
  return (
    <ol className={cn("m-0 flex list-none flex-col p-0", className)}>
      {steps.map((step, index) => {
        const state = index < current ? "done" : index === current ? "current" : "todo";
        return (
          <li
            key={step.label}
            aria-current={state === "current" ? "step" : undefined}
            className="relative grid grid-cols-[22px_1fr] gap-3 pb-4 before:absolute before:top-5 before:bottom-0 before:left-2.5 before:w-0.5 before:bg-border last:before:hidden"
          >
            <i
              aria-hidden="true"
              className={cn(
                "relative size-[22px] rounded-full border-2 border-input bg-card",
                state === "done" && "border-primary bg-primary",
                state === "current" && "border-[6px] border-primary",
              )}
            />
            <span>
              {state === "current" ? <b>{step.label}</b> : step.label}
              <span className="sr-only"> ({t(`step_${state}`)})</span>
              {state === "current" && step.hint ? (
                <span className="block text-sm text-muted-foreground">{step.hint}</span>
              ) : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
}
