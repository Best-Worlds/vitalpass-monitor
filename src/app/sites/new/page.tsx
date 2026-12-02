import { BackLink } from "@/components/back-link";
import { PageBody } from "@/components/page-body";
import { SectionHeader } from "@/components/section-header";
import { SiteForm } from "@/components/site-form";
import { Card, CardContent } from "@/components/ui/card";

export default function NewSitePage() {
  return (
    <>
      <SectionHeader back={<BackLink href="/">Back to Sites</BackLink>}>
        <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight">
          Add Site
        </h1>
        <p className="text-sm text-muted-foreground">
          Add an origin to start storing CrUX snapshots.
        </p>
      </SectionHeader>

      <PageBody className="gap-6">
        <Card className="max-w-md">
          <CardContent>
            <SiteForm />
          </CardContent>
        </Card>
      </PageBody>
    </>
  );
}
