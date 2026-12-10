import { Link } from "@/shared/i18n/navigation";
import { siteConfig } from "@/shared/config/site";

/** Brand mark from the prototype. Replace with the final logo (SVG in /public) when there is one. */
export function Logo({ label }: { suffix?: string; label: string }) {
  return (
    <Link
      href="/"
      aria-label={label}
      className="flex items-center gap-2.5 rounded-md text-[19px] font-extrabold text-foreground no-underline"
    >
      <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true" className="shrink-0">
        <rect width="30" height="30" rx="6" className="fill-primary" />
        <path
          d="M7 20c3-6 6-1 8-5s5-6 8-4"
          fill="none"
          className="stroke-primary-foreground"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="7" cy="20" r="2.4" className="fill-primary-foreground" />
        {/* Brand gold, part of the logo artwork. */}
        <circle cx="23" cy="11" r="2.4" fill="#F0B54E" />
      </svg>
      {siteConfig.shortName}
    </Link>
  );
}
