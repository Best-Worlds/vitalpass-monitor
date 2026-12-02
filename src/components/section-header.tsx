import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeader({
  back,
  action,
  children,
  className,
}: {
  back?: ReactNode;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-section-header className={cn("w-full", className)}>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 pt-8">
        {back ? <div className="flex min-h-7 items-center">{back}</div> : null}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col gap-1">{children}</div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </div>
    </div>
  );
}
