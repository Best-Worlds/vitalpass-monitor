import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import { auth } from "@/auth";
import { AppSidebar } from "@/components/app-sidebar";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";

import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VitalPass",
  description: "Monitor Core Web Vitals with the Chrome UX Report.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    googleBot: {
      index: false,
      follow: false,
      noarchive: true,
      nosnippet: true,
      noimageindex: true,
    },
  },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const session = await auth();
  const user = session?.user;

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-svh flex-col bg-background">
        <TooltipProvider>
          {user?.email ? (
            <div className="flex min-h-svh flex-col [--app-sidebar-width:0px] md:flex-row md:[--app-sidebar-width:15rem]">
              <AppSidebar email={user.email} />
              <div className="flex min-w-0 flex-1 flex-col">
                <main className="flex w-full flex-1 flex-col">{children}</main>
              </div>
            </div>
          ) : (
            <main className="flex min-h-svh w-full flex-1 flex-col [--app-sidebar-width:0px]">
              {children}
            </main>
          )}
          <Toaster />
        </TooltipProvider>
      </body>
    </html>
  );
}
