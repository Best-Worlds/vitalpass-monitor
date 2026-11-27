import { BackLink } from "@/components/back-link";
import { PageBody } from "@/components/page-body";
import { SectionHeader } from "@/components/section-header";
import { SiteForm } from "@/components/site-form";

export default function NewSitePage() {
  return (
    <>
      <SectionHeader back={<BackLink href="/">Back to Sites</BackLink>}>
        <h1 className="text-2xl font-semibold tracking-tight">Add Site</h1>
      </SectionHeader>

      <PageBody className="gap-6">
        <SiteForm />
      </PageBody>
    </>
  );
}
