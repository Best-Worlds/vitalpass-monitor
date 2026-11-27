"use client";

import { ClockIcon } from "lucide-react";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export function WeeklyCheckStatus({ enabled }: { enabled: boolean }) {
  const label = enabled ? "Monitor On" : "Monitor Off";

  return (
    <Tooltip>
      <TooltipTrigger
        delay={200}
        render={
          <span
            className={cn(
              "relative z-10 ml-auto inline-flex shrink-0",
              enabled ? "text-green-600" : "text-muted-foreground/35",
            )}
          />
        }
      >
        <ClockIcon aria-hidden className="size-4" />
        <span className="sr-only">{label}</span>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
