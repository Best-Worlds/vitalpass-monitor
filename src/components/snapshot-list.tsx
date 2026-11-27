"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";

import { SnapshotCard } from "@/components/snapshot-card";
import { useSnapshotRefresh } from "@/components/snapshot-refresh";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { SnapshotPage } from "@/lib/snapshots";
import { listSnapshotPageAction } from "@/server/actions";

export function SnapshotList({
  siteId,
  action,
}: {
  siteId: string;
  action?: ReactNode;
}) {
  const { version } = useSnapshotRefresh();
  const [seenVersion, setSeenVersion] = useState(version);
  const [request, setRequest] = useState({ page: 1, token: 0 });
  const [result, setResult] = useState<SnapshotPage | null>(null);
  const [error, setError] = useState<string | null>(null);

  if (version !== seenVersion) {
    setSeenVersion(version);
    if (version > 0) {
      setRequest({ page: 1, token: request.token + 1 });
      setResult(null);
      setError(null);
    }
  }

  useEffect(() => {
    let cancelled = false;

    void listSnapshotPageAction(siteId, request.page).then(
      (page) => {
        if (cancelled) {
          return;
        }

        if (page.snapshots.length === 0 && page.page > 1) {
          setRequest({ page: page.page - 1, token: request.token + 1 });
          return;
        }

        setResult(page);
      },
      () => {
        if (!cancelled) {
          setError("Could not load snapshots.");
        }
      },
    );

    return () => {
      cancelled = true;
    };
  }, [siteId, request]);

  const loading = result === null && error === null;
  const showPager = result !== null && result.pageCount > 1;
  const empty = result !== null && result.snapshots.length === 0;

  return (
    <Card className="gap-3 pt-0">
      <CardHeader variant="metal">
        <CardTitle className="text-sm">Snapshots</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        {action ? <div className="flex justify-start">{action}</div> : null}
        {loading ? (
          <p className="text-sm text-muted-foreground" role="status">
            Loading snapshots…
          </p>
        ) : null}
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        {empty ? (
          <div className="flex flex-col gap-1">
            <p className="text-sm font-medium">No snapshots yet</p>
            <CardDescription>
              Use Take a Snapshot to store origin and home for mobile and
              desktop.
            </CardDescription>
          </div>
        ) : null}
        {result && result.snapshots.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {result.snapshots.map((snapshot) => (
              <li key={snapshot.id}>
                <SnapshotCard
                  siteId={siteId}
                  snapshotId={snapshot.id}
                  collectedAt={snapshot.collectedAt}
                  onDeleted={() => {
                    setResult(null);
                    setError(null);
                    setRequest((current) => ({
                      page: current.page,
                      token: current.token + 1,
                    }));
                  }}
                />
              </li>
            ))}
          </ul>
        ) : null}
        {showPager && result ? (
          <div className="flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={result.page <= 1}
              onClick={() => {
                setResult(null);
                setError(null);
                setRequest((current) => ({
                  page: current.page - 1,
                  token: current.token + 1,
                }));
              }}
            >
              Previous
            </Button>
            <p className="text-sm text-muted-foreground">
              Page {result.page} of {result.pageCount}
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={result.page >= result.pageCount}
              onClick={() => {
                setResult(null);
                setError(null);
                setRequest((current) => ({
                  page: current.page + 1,
                  token: current.token + 1,
                }));
              }}
            >
              Next
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
