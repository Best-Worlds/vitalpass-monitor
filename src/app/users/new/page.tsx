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
        <p className="text-sm text-muted-foreground">
          Create an account so someone can sign in.
        </p>
      </SectionHeader>

      <PageBody className="gap-6">
        <Card className="max-w-md">
          <CardContent>
            <UserForm />
          </CardContent>
        </Card>
      </PageBody>
    </>
  );
}
