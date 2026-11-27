import { ChartLineIcon } from "lucide-react";

import { CollectForm } from "@/components/collect-form";
import { CruxScopeTabs } from "@/components/crux-scope-tabs";
import { FormFactorLabel } from "@/components/form-factor-label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { VitalsDistributionChart } from "@/components/vitals-distribution-chart";
import { VitalsTrendChart } from "@/components/vitals-trend-chart";
import { formatFormFactor, HISTORY_WEEKS, homeUrlFromOrigin } from "@/lib/crux";
import { env } from "@/lib/env";
import { assessCwVStatus, formatCollectionPeriod } from "@/lib/vitals";
import {
  getCurrentMonthRecords,
  getWeeklyTrend,
  type CurrentMonthResult,
  type WeeklyTrendResult,
} from "@/server/crux";

function collectionPeriodFrom(result: CurrentMonthResult): string | null {
  if (result.status !== "ready") {
    return null;
  }

  return result.records[0]?.metrics.collectionPeriod ?? null;
}

function cwvStatusFrom(result: CurrentMonthResult) {
  if (result.status !== "ready") {
    return null;
  }

  return assessCwVStatus(result.records.map((record) => record.metrics));
}

function ChartsGrid({
  result,
  emptyMessage,
}: {
  result: CurrentMonthResult;
  emptyMessage: string;
}) {
  if (result.status === "missing-key") {
    return (
      <Card>
        <CardHeader>
          <CardTitle>CrUX API key required</CardTitle>
          <CardDescription>
            Set CRUX_API_KEY in .env and restart the server to load this
            month&apos;s field data.
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  if (result.records.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No field data</CardTitle>
          <CardDescription>
            {result.errors[0]?.message ?? emptyMessage}
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {result.records.map((record) => (
        <Card key={record.formFactor} className="gap-3 pt-0">
          <CardHeader variant="metal">
            <CardTitle className="text-sm">
              <FormFactorLabel formFactor={record.formFactor} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <VitalsDistributionChart
              lcp={{
                p75: record.metrics.lcp,
                distribution: record.metrics.lcpDistribution,
              }}
              inp={{
                p75: record.metrics.inp,
                distribution: record.metrics.inpDistribution,
              }}
              cls={{
                p75: record.metrics.cls,
                distribution: record.metrics.clsDistribution,
              }}
              fcp={{
                p75: record.metrics.fcp,
                distribution: record.metrics.fcpDistribution,
              }}
              ttfb={{
                p75: record.metrics.ttfb,
                distribution: record.metrics.ttfbDistribution,
              }}
            />
          </CardContent>
        </Card>
      ))}
      {result.errors.map((error) => (
        <Card key={error.formFactor} className="gap-3 pt-0">
          <CardHeader variant="metal">
            <CardTitle className="text-sm">
              <FormFactorLabel formFactor={error.formFactor} />
            </CardTitle>
            <CardDescription>{error.message}</CardDescription>
          </CardHeader>
        </Card>
      ))}
    </div>
  );
}

function cwvStatusFromTrend(result: WeeklyTrendResult) {
  if (result.status !== "ready") {
    return null;
  }

  return assessCwVStatus(
    result.records.map((record) => {
      const latest = record.points.at(-1);
      return {
        lcp: latest?.lcp ?? null,
        inp: latest?.inp ?? null,
        cls: latest?.cls ?? null,
      };
    }),
  );
}

function TrendPanel({
  result,
  emptyMessage,
}: {
  result: WeeklyTrendResult;
  emptyMessage: string;
}) {
  if (result.status === "missing-key") {
    return (
      <p className="text-sm text-muted-foreground">
        Set CRUX_API_KEY in .env and restart the server to load weekly trends.
      </p>
    );
  }

  if (result.records.length === 0 && result.errors.length === 0) {
    return <p className="text-sm text-muted-foreground">{emptyMessage}</p>;
  }

  const phone = result.records.find((record) => record.formFactor === "PHONE");
  const desktop = result.records.find((record) => record.formFactor === "DESKTOP");
  const hasPoints =
    (phone?.points.length ?? 0) > 0 || (desktop?.points.length ?? 0) > 0;

  return (
    <div className="flex flex-col gap-4">
      {hasPoints ? (
        <VitalsTrendChart
          phone={phone?.points ?? []}
          desktop={desktop?.points ?? []}
        />
      ) : (
        <p className="text-sm text-muted-foreground">
          CrUX has no weekly points for this period.
        </p>
      )}
      {result.errors.map((error) => (
        <p key={error.formFactor} className="text-sm text-muted-foreground">
          {formatFormFactor(error.formFactor)}: {error.message}
        </p>
      ))}
    </div>
  );
}

function TrendGrid({
  originTrend,
  homeTrend,
}: {
  originTrend: WeeklyTrendResult;
  homeTrend: WeeklyTrendResult;
}) {
  if (
    originTrend.status === "missing-key" &&
    homeTrend.status === "missing-key"
  ) {
    return null;
  }

  const originEmpty =
    originTrend.status === "ready" &&
    originTrend.records.length === 0 &&
    originTrend.errors.length === 0;
  const homeEmpty =
    homeTrend.status === "ready" &&
    homeTrend.records.length === 0 &&
    homeTrend.errors.length === 0;

  if (originEmpty && homeEmpty) {
    return null;
  }

  return (
    <Card className="gap-3 pt-0">
      <CardHeader variant="metal">
        <CardTitle className="text-sm">
          <span className="inline-flex items-center gap-2">
            <ChartLineIcon aria-hidden className="size-4 text-muted-foreground" />
            Last {HISTORY_WEEKS} weeks
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <CruxScopeTabs
          origin={
            <TrendPanel
              result={originTrend}
              emptyMessage="CrUX has no weekly trend for this origin."
            />
          }
          home={
            <TrendPanel
              result={homeTrend}
              emptyMessage="CrUX has no weekly trend for the home URL."
            />
          }
          originStatus={cwvStatusFromTrend(originTrend)}
          homeStatus={cwvStatusFromTrend(homeTrend)}
        />
      </CardContent>
    </Card>
  );
}

function SnapshotAction({ siteId }: { siteId: string }) {
  if (!env.CRUX_API_KEY) {
    return (
      <p className="max-w-xs text-sm text-muted-foreground">
        Set CRUX_API_KEY in .env and restart the server to save snapshots.
      </p>
    );
  }

  return <CollectForm siteId={siteId} />;
}

export async function CurrentMonthCharts({
  origin,
  siteId,
}: {
  origin: string;
  siteId: string;
}) {
  const homeUrl = homeUrlFromOrigin(origin);
  const [originResult, homeResult, originTrend, homeTrend] = await Promise.all([
    getCurrentMonthRecords({ kind: "origin", origin }),
    getCurrentMonthRecords({ kind: "url", url: homeUrl }),
    getWeeklyTrend({ kind: "origin", origin }),
    getWeeklyTrend({ kind: "url", url: homeUrl }),
  ]);

  const period =
    collectionPeriodFrom(originResult) ?? collectionPeriodFrom(homeResult);

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-lg font-medium">
          <span>This month</span>
          {period ? (
            <span className="text-sm font-normal text-muted-foreground">
              {formatCollectionPeriod(period)}
            </span>
          ) : null}
        </h2>
      </div>

      <CruxScopeTabs
        origin={
          <ChartsGrid
            result={originResult}
            emptyMessage="CrUX has no data for this origin."
          />
        }
        home={
          <ChartsGrid
            result={homeResult}
            emptyMessage="CrUX has no page-level data for the home URL."
          />
        }
        originStatus={cwvStatusFrom(originResult)}
        homeStatus={cwvStatusFrom(homeResult)}
        action={<SnapshotAction siteId={siteId} />}
      />

      <TrendGrid originTrend={originTrend} homeTrend={homeTrend} />
    </div>
  );
}

export function CurrentMonthChartsFallback({ siteId }: { siteId: string }) {
  return (
    <div className="flex flex-col gap-4">
      <div>
        <h2 className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-lg font-medium">
          <span>This month</span>
          <span className="h-4 w-40 animate-pulse rounded bg-muted" />
        </h2>
      </div>

      <div className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex w-fit gap-1 rounded-lg border p-1">
            <div className="h-8 w-16 rounded-md bg-muted" />
            <div className="h-8 w-14 rounded-md" />
          </div>
          <SnapshotAction siteId={siteId} />
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {(["PHONE", "DESKTOP"] as const).map((formFactor) => (
            <Card key={formFactor} className="gap-3 pt-0">
              <CardHeader variant="metal">
                <CardTitle className="text-sm">
                  <FormFactorLabel formFactor={formFactor} />
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col gap-5">
                {["LCP", "INP", "CLS"].map((metric) => (
                  <div key={metric} className="flex flex-col gap-2">
                    <div className="flex items-center justify-between gap-3">
                      <div className="h-4 w-40 max-w-[55%] animate-pulse rounded bg-muted" />
                      <div className="h-4 w-12 animate-pulse rounded bg-muted" />
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-foreground/5 px-2 py-1">
                      <div className="h-2.5 min-w-0 flex-1 animate-pulse rounded-full bg-muted" />
                      <div className="size-6 shrink-0 animate-pulse rounded-full bg-muted" />
                    </div>
                  </div>
                ))}
                <div className="flex flex-col gap-5 border-t pt-5">
                  {["FCP", "TTFB"].map((metric) => (
                    <div key={metric} className="flex flex-col gap-2">
                      <div className="flex items-center justify-between gap-3">
                        <div className="h-4 w-36 max-w-[55%] animate-pulse rounded bg-muted" />
                        <div className="h-4 w-12 animate-pulse rounded bg-muted" />
                      </div>
                      <div className="flex items-center gap-2 rounded-full bg-foreground/5 px-2 py-1">
                        <div className="h-2.5 min-w-0 flex-1 animate-pulse rounded-full bg-muted" />
                        <div className="size-6 shrink-0 animate-pulse rounded-full bg-muted" />
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
