import { AlertTriangleIcon, InboxIcon, Loader2Icon } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/shared/ui/button";
import { cn } from "@/shared/utils/cn";

export function LoadingState({ label, className }: { label: string; className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn("flex items-center justify-center gap-2 py-12 text-muted-foreground", className)}
    >
      <Loader2Icon className="size-5 animate-spin" aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
  boxed = false,
  className,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
  /** Dashed frame, no icon: an empty result list or a missing page on public pages. */
  boxed?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 py-12 text-center",
        boxed && "rounded-lg border border-dashed border-input px-6",
        className,
      )}
    >
      {boxed ? null : <InboxIcon className="size-10 text-muted-foreground" aria-hidden="true" />}
      <div className="space-y-1">
        <p className={boxed ? "text-lg font-bold" : "font-medium"}>{title}</p>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function ErrorState({
  title,
  description,
  retryLabel,
  onRetry,
  className,
}: {
  title: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  className?: string;
}) {
  return (
    <div role="alert" className={cn("flex flex-col items-center justify-center gap-3 py-12 text-center", className)}>
      <AlertTriangleIcon className="size-10 text-destructive" aria-hidden="true" />
      <div className="space-y-1">
        <p className="font-medium">{title}</p>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {onRetry && retryLabel ? (
        <Button variant="outline" onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </div>
  );
}
