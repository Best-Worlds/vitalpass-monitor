import { PlusIcon } from "lucide-react";
import Link from "next/link";

import { auth } from "@/auth";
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
      <SectionHeader
        action={
          <Link href="/users/new" className={buttonVariants()}>
            <PlusIcon data-icon="inline-start" />
            Add User
          </Link>
        }
      >
        <h1 className="text-[1.75rem] leading-tight font-bold tracking-tight">
          Users
        </h1>
        <p className="text-sm text-muted-foreground">
          People who can sign in to VitalPass.
        </p>
      </SectionHeader>

      <PageBody className="gap-4">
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
          <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
            {users.map((user) => (
              <li
                key={user.id}
                className="relative transition-colors hover:bg-muted/40"
              >
                <div className="flex items-center justify-between gap-4 px-4 py-3.5">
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
