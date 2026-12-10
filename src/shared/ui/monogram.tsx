import { cn } from "@/shared/utils/cn";

const SIZES = {
  xs: "size-[26px] rounded text-xs",
  sm: "size-[30px] rounded-md text-sm",
  md: "size-11 rounded-lg",
  lg: "size-[72px] rounded-lg text-2xl",
} as const;

type MonogramProps = {
  /** Two letters: "XT". */
  text: string;
  /** Brand colour from the company's profile; white text must stay readable on it. */
  color: string;
  size?: keyof typeof SIZES;
  className?: string;
};

/** Square logo placeholder with initials, until companies upload a logo. Decorative: show the name next to it. */
export function Monogram({ text, color, size = "md", className }: MonogramProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 items-center justify-center font-extrabold text-white",
        SIZES[size],
        className,
      )}
      style={{ backgroundColor: color }}
    >
      {text}
    </span>
  );
}
