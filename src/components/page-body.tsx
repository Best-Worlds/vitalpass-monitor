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
        "mx-auto flex w-full max-w-6xl flex-1 flex-col px-6 pt-5 pb-10",
        className,
      )}
    >
      {children}
    </div>
  );
}
