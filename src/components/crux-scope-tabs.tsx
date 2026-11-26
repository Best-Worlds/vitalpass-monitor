"use client";

import { BanIcon, CheckIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { CwvStatus } from "@/lib/vitals";

type Scope = "origin" | "home";

const TABS: { id: Scope; label: string }[] = [
  { id: "origin", label: "Origin" },
  { id: "home", label: "Home" },
];

function CwvStatusIcon({ status }: { status: CwvStatus }) {
  if (status === "pass") {
    return (
      <CheckIcon
        aria-label="Core Web Vitals passed"
        className="size-3.5 text-[#0cce6b]"
        strokeWidth={2.5}
      />
    );
  }

  return (
    <BanIcon
      aria-label="Core Web Vitals failed"
      className="size-3.5 text-[#ff4e42]"
      strokeWidth={2.5}
    />
  );
}

export function CruxScopeTabs({
  origin,
  home,
  action,
  originStatus = null,
  homeStatus = null,
}: {
  origin: ReactNode;
  home: ReactNode;
  action?: ReactNode;
  originStatus?: CwvStatus | null;
  homeStatus?: CwvStatus | null;
}) {
  const [scope, setScope] = useState<Scope>("origin");
  const panel = scope === "origin" ? origin : home;
  const statusByScope = { origin: originStatus, home: homeStatus };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="CrUX scope"
          className="flex w-fit gap-1 rounded-lg border p-1"
        >
          {TABS.map((tab) => {
            const selected = scope === tab.id;
            const status = statusByScope[tab.id];

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setScope(tab.id)}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  selected
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
                {status ? <CwvStatusIcon status={status} /> : null}
              </button>
            );
          })}
        </div>
        {action}
      </div>
      <div role="tabpanel">{panel}</div>
    </div>
  );
}
