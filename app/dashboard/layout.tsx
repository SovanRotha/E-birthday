import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";
import { PlatformLogo } from "@/components/layout/platform-logo";
import { PlatformProvider } from "@/components/layout/platform-provider";
import { ToastProvider } from "@/components/ui/toast";
import { LogoutButton } from "@/features/auth/logout-button";
import { DashboardNav } from "@/features/dashboard/dashboard-nav";
import { getOptionalUser } from "@/lib/auth";
import { getPlatform } from "@/services/platform-service";
import { isStaff } from "@/types/user";

export const metadata: Metadata = { robots: { index: false } };

/** Chrome only. Each page calls requireUser() itself, next to the data it guards. */
export default async function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <PlatformProvider platform={await getPlatform()}>
      <ToastProvider>
        <div className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
          <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line py-4">
            <PlatformLogo />
            <div className="flex w-full items-center justify-between gap-1 sm:w-auto">
              <Suspense fallback={null}>
                <DashboardNav />
              </Suspense>
              <Suspense fallback={null}>
                <AdminLink />
              </Suspense>
              <LogoutButton />
            </div>
          </header>
          <main className="pt-10">{children}</main>
        </div>
      </ToastProvider>
    </PlatformProvider>
  );
}

async function AdminLink() {
  const user = await getOptionalUser();
  return (
    user &&
    isStaff(user) && (
      <Link
        href="/admin"
        className="inline-flex min-h-11 items-center gap-2 rounded-full px-2.5 text-sm font-medium text-gold hover:text-white sm:px-4"
      >
        <ShieldCheck aria-hidden className="hidden size-4 sm:block" />
        Admin
      </Link>
    )
  );
}
