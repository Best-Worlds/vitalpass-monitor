import { ClockIcon } from "lucide-react";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BackLink } from "@/components/back-link";
import { DeleteSiteButton } from "@/components/delete-site-button";
import {
  CurrentMonthCharts,
  CurrentMonthChartsFallback,
} from "@/components/current-month-charts";
import { PageBody } from "@/components/page-body";
import { SectionHeader } from "@/components/section-header";
import { SiteAlerts } from "@/components/site-alerts";
import { SnapshotAction } from "@/components/snapshot-action";
import { SnapshotList } from "@/components/snapshot-list";
import { SnapshotRefreshProvider } from "@/components/snapshot-refresh";
import { StickyPageShell } from "@/components/sticky-page-title";
import { WeeklyCheckToggle } from "@/components/weekly-check-toggle";
import {
  Card,
  CardAction,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getSite } from "@/server/sites";

export const dynamic = "force-dynamic";

export default async function SitePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const site = await getSite(id);

  if (!site) {
    notFound();
  }

  return (
    <SnapshotRefreshProvider>
      <StickyPageShell title={site.name}>
        <SectionHeader back={<BackLink href="/">Back to Sites</BackLink>}>
          <h1 className="text-2xl font-semibold tracking-tight">{site.name}</h1>
        </SectionHeader>

        <PageBody className="gap-6">
          <div className="flex w-full items-center justify-between gap-4">
            <p className="min-w-0 truncate text-sm text-muted-foreground">
              {site.origin}
            </p>
            <DeleteSiteButton siteId={site.id} />
          </div>

          <Card className="gap-0 pt-0">
            <CardHeader variant="metal">
              <CardTitle className="text-sm">
                <span className="inline-flex items-center gap-2">
                  <ClockIcon
                    aria-hidden
                    className="size-4 text-muted-foreground"
                  />
                  Monitor
                </span>
              </CardTitle>
              <CardAction className="self-center">
                <WeeklyCheckToggle
                  siteId={site.id}
                  enabled={site.weeklyCheckEnabled}
                />
              </CardAction>
            </CardHeader>
            <SiteAlerts siteId={site.id} />
          </Card>

          <section>
            <Suspense fallback={<CurrentMonthChartsFallback />}>
              <CurrentMonthCharts origin={site.origin} />
            </Suspense>
          </section>

          <SnapshotList
            siteId={site.id}
            action={<SnapshotAction siteId={site.id} />}
          />
        </PageBody>
      </StickyPageShell>
    </SnapshotRefreshProvider>
  );
}
