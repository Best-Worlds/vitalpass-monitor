import Link from "next/link";

import { SignOutButton } from "@/components/sign-out-button";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type UserMenuProps = {
  email: string;
};

const headerButtonClassName =
  "border-slate-700 bg-transparent text-slate-50 hover:bg-slate-800 hover:text-slate-50";

export function UserMenu({ email }: UserMenuProps) {
  return (
    <div className="flex items-center gap-3">
      <p className="max-w-40 truncate text-sm text-slate-400 sm:max-w-none">
        {email}
      </p>
      <div className="flex items-center gap-2">
        <Link
          href="/users"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            headerButtonClassName,
          )}
        >
          Users
        </Link>
        <SignOutButton className={headerButtonClassName} />
      </div>
    </div>
  );
}
