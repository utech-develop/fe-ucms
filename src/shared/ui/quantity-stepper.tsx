"use client";

import { MinusIcon, PlusIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId } from "react";

import { cn } from "@/shared/utils/cn";

type QuantityStepperProps = {
  label: string;
  /** Line under the label: "Từ 12 tuổi". */
  hint?: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  /** Submitted with the form as a hidden input. */
  name?: string;
  className?: string;
};

const stepButton =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-md border border-input bg-card text-foreground hover:bg-accent disabled:cursor-not-allowed disabled:opacity-40";

/** − 2 + for counting guests. Buttons disable at the limits; the count is announced when it changes. */
export function QuantityStepper({
  label,
  hint,
  value,
  onChange,
  min = 0,
  max = 99,
  name,
  className,
}: QuantityStepperProps) {
  const t = useTranslations("ui");
  const labelId = useId();
  return (
    <div role="group" aria-labelledby={labelId} className={cn("flex items-center justify-between gap-2.5", className)}>
      <span>
        <b id={labelId}>{label}</b>
        {hint ? <span className="block text-sm text-muted-foreground">{hint}</span> : null}
      </span>
      <span className="flex items-center gap-1.5">
        <button
          type="button"
          className={stepButton}
          aria-label={t("decrease", { label })}
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
        >
          <MinusIcon className="size-4" aria-hidden="true" />
        </button>
        <output aria-live="polite" className="w-7 text-center font-bold tabular-nums">
          {value}
        </output>
        <button
          type="button"
          className={stepButton}
          aria-label={t("increase", { label })}
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
        >
          <PlusIcon className="size-4" aria-hidden="true" />
        </button>
        {name ? <input type="hidden" name={name} value={value} /> : null}
      </span>
    </div>
  );
}
