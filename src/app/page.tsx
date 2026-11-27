import { PlusIcon } from "lucide-react";
import Link from "next/link";

import { DeleteSiteButton } from "@/components/delete-site-button";
import { PageBody } from "@/components/page-body";
import { SectionHeader } from "@/components/section-header";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { WeeklyCheckStatus } from "@/components/weekly-check-status";
import { listSites } from "@/server/sites";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const sites = await listSites();

  return (
    <>
      <SectionHeader>
        <h1 className="text-2xl font-semibold tracking-tight">Sites</h1>
      </SectionHeader>

      <PageBody className="gap-2">
        <div className="flex justify-end">
          <Link
            href="/sites/new"
            className={buttonVariants({ variant: "success" })}
          >
            <PlusIcon data-icon="inline-start" />
            Add Site
          </Link>
        </div>

        {sites.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No sites yet</CardTitle>
              <CardDescription>
                Add an origin to store CrUX snapshots after VitalPass is applied.
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
            {sites.map((site) => (
              <li
                key={site.id}
                className="relative transition-colors hover:bg-muted/40"
              >
                <div className="flex items-center gap-3 px-3 py-2.5">
                  <Link
                    href={`/sites/${site.id}`}
                    className="flex min-w-0 flex-1 items-center gap-3 after:absolute after:inset-0"
                  >
                    <span className="shrink-0 text-sm font-medium">
                      {site.name}
                    </span>
                    <span className="truncate text-sm text-muted-foreground">
                      {site.origin}
                    </span>
                    <WeeklyCheckStatus enabled={site.weeklyCheckEnabled} />
                  </Link>
                  <div className="relative z-10 shrink-0">
                    <DeleteSiteButton siteId={site.id} size="icon-sm" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
      </PageBody>
    </>
  );
}
