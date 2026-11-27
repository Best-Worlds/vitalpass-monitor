import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function PageBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
