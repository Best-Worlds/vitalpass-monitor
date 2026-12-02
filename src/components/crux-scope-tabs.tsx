"use client";

import { BanIcon, CheckIcon } from "lucide-react";
import { useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";
import type { CwvStatus } from "@/lib/vitals";

export type CruxScope = "origin" | "home";

const TABS: { id: CruxScope; label: string }[] = [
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

export function CruxScopeTabList({
  scope,
  onScopeChange,
  originStatus = null,
  homeStatus = null,
  size = "default",
  className,
}: {
  scope: CruxScope;
  onScopeChange: (scope: CruxScope) => void;
  originStatus?: CwvStatus | null;
  homeStatus?: CwvStatus | null;
  size?: "default" | "sm";
  className?: string;
}) {
  const statusByScope = { origin: originStatus, home: homeStatus };
  const compact = size === "sm";

  return (
    <div
      role="tablist"
      aria-label="CrUX scope"
      className={cn(
        "flex w-fit gap-1 rounded-lg border border-border bg-muted/80 p-1",
        compact ? "p-0.5" : "p-1",
        className,
      )}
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
            onClick={() => onScopeChange(tab.id)}
            className={cn(
              "inline-flex cursor-pointer items-center gap-1.5 rounded-md font-medium transition-colors",
              compact
                ? "px-2.5 py-1 text-xs"
                : "px-3 py-1.5 text-sm",
              selected
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {tab.label}
            {status ? <CwvStatusIcon status={status} /> : null}
          </button>
        );
      })}
    </div>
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
  const [scope, setScope] = useState<CruxScope>("origin");
  const panel = scope === "origin" ? origin : home;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <CruxScopeTabList
          scope={scope}
          onScopeChange={setScope}
          originStatus={originStatus}
          homeStatus={homeStatus}
        />
        {action}
      </div>
      <div role="tabpanel">{panel}</div>
    </div>
  );
}
