"use client";

import { GlobeIcon, UsersIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { BrandMark } from "@/components/brand-mark";
import { SignOutButton } from "@/components/sign-out-button";
import { cn } from "@/lib/utils";

const NAV = [
  {
    href: "/",
    label: "Sites",
    icon: GlobeIcon,
    isActive: (pathname: string) =>
      pathname === "/" || pathname.startsWith("/sites"),
  },
  {
    href: "/users",
    label: "Users",
    icon: UsersIcon,
    isActive: (pathname: string) => pathname.startsWith("/users"),
  },
] as const;

function NavLinks({
  pathname,
  compact = false,
}: {
  pathname: string;
  compact?: boolean;
}) {
  return (
    <>
      {NAV.map((item) => {
        const active = item.isActive(pathname);
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            aria-label={compact ? item.label : undefined}
            title={compact ? item.label : undefined}
            className={cn(
              "flex items-center rounded-lg text-sm font-medium transition-colors",
              compact ? "size-9 justify-center" : "gap-2.5 px-3 py-2",
              active
                ? "bg-sidebar-accent text-sidebar-accent-foreground"
                : "text-sidebar-foreground/70 hover:bg-white/5 hover:text-sidebar-foreground",
            )}
          >
            <Icon className="size-4 shrink-0" aria-hidden />
            {compact ? null : item.label}
          </Link>
        );
      })}
    </>
  );
}

export function AppSidebar({ email }: { email: string }) {
  const pathname = usePathname();

  return (
    <>
      <aside className="sticky top-0 hidden h-svh w-(--app-sidebar-width) shrink-0 flex-col bg-sidebar text-sidebar-foreground md:flex">
        <div className="px-5 pt-6 pb-5">
          <Link href="/" className="inline-flex">
            <BrandMark />
          </Link>
          <p className="mt-4 flex items-center gap-2 text-xs text-sidebar-foreground/60">
            <span
              aria-hidden
              className="size-1.5 shrink-0 rounded-full bg-emerald-400"
            />
            <span className="truncate">{email}</span>
          </p>
        </div>
        <nav aria-label="Main" className="flex flex-col gap-1 px-3">
          <NavLinks pathname={pathname} />
        </nav>
        <div className="mt-auto px-3 py-4">
          <SignOutButton
            variant="ghost"
            size="default"
            className="h-9 w-full justify-start px-3 font-normal text-sidebar-foreground/70 hover:bg-white/5 hover:text-sidebar-foreground"
          />
        </div>
      </aside>
      <header className="sticky top-0 z-40 flex h-14 items-center justify-between gap-3 bg-sidebar px-4 text-sidebar-foreground md:hidden">
        <Link href="/" className="inline-flex min-w-0">
          <BrandMark />
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1">
          <NavLinks pathname={pathname} compact />
          <SignOutButton
            variant="ghost"
            size="sm"
            className="h-9 px-2 font-normal text-sidebar-foreground/70 hover:bg-white/5 hover:text-sidebar-foreground"
          />
        </nav>
      </header>
    </>
  );
}
