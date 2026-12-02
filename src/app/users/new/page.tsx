import { BackLink } from "@/components/back-link";
import { PageBody } from "@/components/page-body";
import { SectionHeader } from "@/components/section-header";
import { UserForm } from "@/components/user-form";
import { Card, CardContent } from "@/components/ui/card";

export default function NewUserPage() {
  return (
    <>
      <SectionHeader back={<BackLink href="/users">Back to Users</BackLink>}>
        <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight">
          Add User
        </h1>
      </SectionHeader>

      <PageBody className="gap-6">
        <Card className="max-w-lg [--card-spacing:--spacing(8)]">
          <CardContent>
            <UserForm />
          </CardContent>
        </Card>
      </PageBody>
    </>
  );
}
