import type { ReactNode } from "react";

import { cn } from "@/shared/utils/cn";

type SectionProps = {
  title: ReactNode;
  /** Link or button at the right of the title, e.g. a "See all" `TextLink`. */
  action?: ReactNode;
  /** `alt`: bordered band, used every other section on long pages. */
  tone?: "default" | "alt";
  id?: string;
  className?: string;
  children: ReactNode;
};

/** Full-width band of a public page: page width, heading, optional action, content. */
export function Section({ title, action, tone = "default", id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("py-[clamp(36px,5vw,64px)]", tone === "alt" && "border-y bg-background", className)}>
      <div className="site-wrap">
        <SectionHeader title={title} action={action} />
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  title,
  action,
  className,
}: {
  title: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-6 flex flex-wrap items-end justify-between gap-x-8 gap-y-3", className)}>
      <h2 className="text-[clamp(26px,3vw,34px)] font-bold">{title}</h2>
      {action}
    </div>
  );
}

/** Block inside a page column (tour detail: itinerary, departures, policy). Ruled on top. */
export function ContentSection({
  title,
  className,
  children,
}: {
  title: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section className={cn("border-t py-6", className)}>
      <h2 className="mb-3.5 text-2xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
