import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { PlatformLogo } from "@/components/layout/platform-logo";
import { PlatformProvider } from "@/components/layout/platform-provider";
import { Skeleton } from "@/components/ui/skeleton";
import { ToastProvider } from "@/components/ui/toast";
import { AdminNav } from "@/features/admin/admin-nav";
import { LogoutButton } from "@/features/auth/logout-button";
import { requireStaff } from "@/lib/auth";
import { getPlatform } from "@/services/platform-service";

export const metadata: Metadata = { robots: { index: false } };

/** Chrome only. Each page calls requireStaff() itself, next to the data it guards. */
export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <PlatformProvider platform={await getPlatform()}>
      <ToastProvider>
        <div className="mx-auto max-w-7xl px-5 pb-20 sm:px-8">
          <header className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-line py-4">
            <div className="flex items-center gap-3">
              <PlatformLogo />
              <span className="rounded-full border border-gold/60 px-2.5 py-0.5 text-xs font-medium text-gold">
                Admin
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Link
                href="/dashboard"
                className="inline-flex min-h-11 items-center gap-2 rounded-full px-2.5 text-sm font-medium text-muted hover:text-white sm:px-4"
              >
                <ArrowLeft aria-hidden className="size-4" />
                My websites
              </Link>
              <LogoutButton />
            </div>
          </header>
          <div className="grid gap-8 pt-8 lg:grid-cols-[12rem_minmax(0,1fr)] lg:gap-12">
            <Suspense fallback={<Skeleton className="h-12 lg:h-96" />}>
              <Navigation />
            </Suspense>
            <main className="min-w-0">{children}</main>
          </div>
        </div>
      </ToastProvider>
    </PlatformProvider>
  );
}

async function Navigation() {
  const { permissions } = await requireStaff();
  return <AdminNav permissions={permissions} />;
}
