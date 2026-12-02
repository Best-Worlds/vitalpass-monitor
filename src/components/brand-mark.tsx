import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  tone = "light",
  wordmark = true,
}: {
  className?: string;
  tone?: "light" | "dark";
  wordmark?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <svg
        aria-hidden
        viewBox="0 0 32 32"
        className="size-7 shrink-0"
      >
        <circle cx="16" cy="16" r="16" fill="#1B6FD4" />
        <path
          d="M7.5 19.5c3.2-7.2 7.4-9.4 16.2-7.6-1.6 5.4-5.6 9.2-11.4 9.6-2.2.2-3.8-.4-4.8-2z"
          fill="#F5C518"
        />
        <circle cx="22.5" cy="11" r="3" fill="#F28C28" />
      </svg>
      {wordmark ? (
        <span
          className={cn(
            "text-[15px] font-bold tracking-tight",
            tone === "light" ? "text-white" : "text-foreground",
          )}
        >
          VitalPass
        </span>
      ) : null}
    </span>
  );
}
