import { PlusIcon } from "lucide-react";
import Link from "next/link";

import { auth } from "@/auth";
import { BackLink } from "@/components/back-link";
import { DeleteUserButton } from "@/components/delete-user-button";
import { PageBody } from "@/components/page-body";
import { SectionHeader } from "@/components/section-header";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { listUsers } from "@/server/users";

export const dynamic = "force-dynamic";

export default async function UsersPage() {
  const [session, users] = await Promise.all([auth(), listUsers()]);
  const currentUserId = session?.user?.id;

  return (
    <>
      <SectionHeader back={<BackLink href="/">Back to Sites</BackLink>}>
        <h1 className="text-2xl font-semibold tracking-tight">Users</h1>
      </SectionHeader>

      <PageBody className="gap-2">
        <div className="flex justify-end">
          <Link
            href="/users/new"
            className={buttonVariants({ variant: "success" })}
          >
            <PlusIcon data-icon="inline-start" />
            Add User
          </Link>
        </div>

        {users.length === 0 ? (
          <Card>
            <CardHeader>
              <CardTitle>No users yet</CardTitle>
              <CardDescription>
                Create a user so someone can sign in.
              </CardDescription>
            </CardHeader>
          </Card>
        ) : (
          <ul className="divide-y divide-border overflow-hidden rounded-xl bg-card ring-1 ring-foreground/10">
            {users.map((user) => (
              <li
                key={user.id}
                className="relative transition-colors hover:bg-muted/40"
              >
                <div className="flex items-center justify-between gap-4 px-3 py-2.5">
                  <Link
                    href={`/users/${user.id}`}
                    className="flex min-w-0 flex-1 items-baseline gap-3 after:absolute after:inset-0"
                  >
                    <span className="truncate text-sm font-medium">
                      {user.email}
                    </span>
                    <span className="truncate text-sm text-muted-foreground">
                      {user.name} {user.lastName}
                    </span>
                  </Link>
                  <div className="relative z-10 shrink-0">
                    <DeleteUserButton
                      userId={user.id}
                      disabled={user.id === currentUserId}
                      size="icon-sm"
                    />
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
