import { cn } from "@/lib/utils";

/**
 * Original SkillMaxer mark: three ascending level bars with an upward
 * arrow cut, rendered as inline SVG on a rounded gradient tile.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "gradient-brand inline-flex size-8 shrink-0 items-center justify-center rounded-lg shadow-lg shadow-primary/30",
        className
      )}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <rect x="4" y="13" width="4" height="7" rx="1.2" fill="white" fillOpacity="0.55" />
        <rect x="10" y="9" width="4" height="11" rx="1.2" fill="white" fillOpacity="0.8" />
        <rect x="16" y="5" width="4" height="15" rx="1.2" fill="white" />
        <path
          d="M5 8.5 L10.5 4.5 L9.5 8 L15 4"
          stroke="white"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0"
        />
      </svg>
    </span>
  );
}

export function Logo({
  className,
  textClassName,
}: {
  className?: string;
  textClassName?: string;
}) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className={cn("text-lg font-bold tracking-tight", textClassName)}>
        Skill<span className="gradient-brand-text">Maxer</span>
      </span>
    </span>
  );
}
