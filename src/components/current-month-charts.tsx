import { FormFactorLabel } from "@/components/form-factor-label";
import { SiteCruxView } from "@/components/site-crux-view";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { VitalsDistributionChart } from "@/components/vitals-distribution-chart";
import { VitalsTrendChart } from "@/components/vitals-trend-chart";
import { formatFormFactor, homeUrlFromOrigin } from "@/lib/crux";
import { assessCwVStatus } from "@/lib/vitals";
import {
  getCurrentMonthRecords,
  getWeeklyTrend,
  type CurrentMonthResult,
  type WeeklyTrendResult,
} from "@/server/crux";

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

function shouldShowTrend(originTrend: WeeklyTrendResult, homeTrend: WeeklyTrendResult) {
  if (
    originTrend.status === "missing-key" &&
    homeTrend.status === "missing-key"
  ) {
    return false;
  }

  const originEmpty =
    originTrend.status === "ready" &&
    originTrend.records.length === 0 &&
    originTrend.errors.length === 0;
  const homeEmpty =
    homeTrend.status === "ready" &&
    homeTrend.records.length === 0 &&
    homeTrend.errors.length === 0;

  return !(originEmpty && homeEmpty);
}

export async function CurrentMonthCharts({ origin }: { origin: string }) {
  const homeUrl = homeUrlFromOrigin(origin);
  const [originResult, homeResult, originTrend, homeTrend] = await Promise.all([
    getCurrentMonthRecords({ kind: "origin", origin }),
    getCurrentMonthRecords({ kind: "url", url: homeUrl }),
    getWeeklyTrend({ kind: "origin", origin }),
    getWeeklyTrend({ kind: "url", url: homeUrl }),
  ]);

  return (
    <SiteCruxView
      originStatus={cwvStatusFrom(originResult)}
      homeStatus={cwvStatusFrom(homeResult)}
      showTrend={shouldShowTrend(originTrend, homeTrend)}
      originCharts={
        <ChartsGrid
          result={originResult}
          emptyMessage="CrUX has no data for this origin."
        />
      }
      homeCharts={
        <ChartsGrid
          result={homeResult}
          emptyMessage="CrUX has no page-level data for the home URL."
        />
      }
      originTrend={
        <TrendPanel
          result={originTrend}
          emptyMessage="CrUX has no weekly trend for this origin."
        />
      }
      homeTrend={
        <TrendPanel
          result={homeTrend}
          emptyMessage="CrUX has no weekly trend for the home URL."
        />
      }
    />
  );
}

export function CurrentMonthChartsFallback() {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex w-fit gap-1 rounded-lg border p-1">
        <div className="h-8 w-16 rounded-md bg-muted" />
        <div className="h-8 w-14 rounded-md" />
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
  );
}
