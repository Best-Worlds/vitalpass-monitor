import { cn } from "@/lib/utils";

export function BrandMark({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const onDark = tone === "light";

  return (
    <span className={cn("inline-flex items-baseline gap-2", className)}>
      <span
        className={cn(
          "text-xl leading-none font-bold tracking-tight",
          onDark ? "text-white" : "text-foreground",
        )}
      >
        VitalPass
      </span>
      <span
        className={cn(
          "text-sm leading-none font-light",
          onDark ? "text-white" : "text-muted-foreground",
        )}
      >
        monitor
      </span>
    </span>
  );
}
