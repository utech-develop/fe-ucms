import type { ReactNode } from "react";

/** Shared look of 403, 404 and 500 pages. */
export function StatusPage({
  code,
  title,
  description,
  actions,
}: {
  code: string;
  title: string;
  description: string;
  actions: ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-24 text-center">
      <p className="font-heading text-6xl font-bold text-primary">{code}</p>
      <h1 className="mt-4 font-heading text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-muted-foreground">{description}</p>
      <div className="mt-8 flex gap-3">{actions}</div>
    </div>
  );
}
