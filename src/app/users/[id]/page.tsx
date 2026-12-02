import { notFound } from "next/navigation";

import { auth } from "@/auth";
import { BackLink } from "@/components/back-link";
import { PageBody } from "@/components/page-body";
import { SectionHeader } from "@/components/section-header";
import { UserForm } from "@/components/user-form";
import { Card, CardContent } from "@/components/ui/card";
import { getUser } from "@/server/users";

export default async function EditUserPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [user, session] = await Promise.all([getUser(id), auth()]);

  if (!user) {
    notFound();
  }

  return (
    <>
      <SectionHeader back={<BackLink href="/users">Back to Users</BackLink>}>
        <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight">
          Edit user
        </h1>
        <p className="truncate text-sm text-muted-foreground">{user.email}</p>
      </SectionHeader>

      <PageBody className="gap-6">
        <Card className="max-w-md">
          <CardContent>
            <UserForm
              user={user}
              allowDelete={session?.user?.id !== user.id}
            />
          </CardContent>
        </Card>
      </PageBody>
    </>
  );
}
