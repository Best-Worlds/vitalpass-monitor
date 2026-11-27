"use client";

import { ChartLineIcon } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";

import {
  CruxScopeTabList,
  type CruxScope,
} from "@/components/crux-scope-tabs";
import { useStickyPageTrailing } from "@/components/sticky-page-title";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { HISTORY_WEEKS } from "@/lib/crux";
import type { CwvStatus } from "@/lib/vitals";

export function SiteCruxView({
  originCharts,
  homeCharts,
  originTrend,
  homeTrend,
  originStatus = null,
  homeStatus = null,
  showTrend,
}: {
  originCharts: ReactNode;
  homeCharts: ReactNode;
  originTrend: ReactNode;
  homeTrend: ReactNode;
  originStatus?: CwvStatus | null;
  homeStatus?: CwvStatus | null;
  showTrend: boolean;
}) {
  const [scope, setScope] = useState<CruxScope>("origin");

  const stickyTabs = useMemo(
    () => (
      <CruxScopeTabList
        size="sm"
        scope={scope}
        onScopeChange={setScope}
        originStatus={originStatus}
        homeStatus={homeStatus}
      />
    ),
    [scope, originStatus, homeStatus],
  );

  useStickyPageTrailing(stickyTabs);

  return (
    <div className="flex flex-col gap-4">
      <div data-crux-scope-tabs>
        <CruxScopeTabList
          scope={scope}
          onScopeChange={setScope}
          originStatus={originStatus}
          homeStatus={homeStatus}
        />
      </div>
      <div role="tabpanel">{scope === "origin" ? originCharts : homeCharts}</div>
      {showTrend ? (
        <Card className="gap-3 pt-0">
          <CardHeader variant="metal">
            <CardTitle className="text-sm">
              <span className="inline-flex items-center gap-2">
                <ChartLineIcon
                  aria-hidden
                  className="size-4 text-muted-foreground"
                />
                Last {HISTORY_WEEKS} weeks
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {scope === "origin" ? originTrend : homeTrend}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
