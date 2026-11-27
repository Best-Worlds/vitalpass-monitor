import { CollectForm } from "@/components/collect-form";
import { env } from "@/lib/env";

export function SnapshotAction({ siteId }: { siteId: string }) {
  if (!env.CRUX_API_KEY) {
    return (
      <p className="max-w-xs text-sm text-muted-foreground">
        Set CRUX_API_KEY in .env and restart the server to save snapshots.
      </p>
    );
  }

  return <CollectForm siteId={siteId} />;
}
