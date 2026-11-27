import { BackLink } from "@/components/back-link";
import { PageBody } from "@/components/page-body";
import { SectionHeader } from "@/components/section-header";
import { UserForm } from "@/components/user-form";

export default function NewUserPage() {
  return (
    <>
      <SectionHeader back={<BackLink href="/users">Back to Users</BackLink>}>
        <h1 className="text-2xl font-semibold tracking-tight">Add User</h1>
      </SectionHeader>

      <PageBody className="gap-6">
        <UserForm />
      </PageBody>
    </>
  );
}
