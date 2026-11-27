import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeader({
  back,
  children,
  className,
}: {
  back?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-section-header className={cn("w-full bg-gray-200", className)}>
      <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-3 px-4 py-4 pt-5">
        <div className="flex min-h-7 items-center">{back}</div>
        {children}
      </div>
    </div>
  );
}
