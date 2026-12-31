import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { type ReactNode, Suspense } from "react";
import { PlatformLogo } from "@/components/layout/platform-logo";
import { getOptionalUser } from "@/lib/auth";

export const metadata: Metadata = { robots: { index: false } };

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-[radial-gradient(60rem_40rem_at_50%_-10%,rgb(233_166_183/0.16),transparent)] px-5 pt-5 pb-12 sm:px-8">
      <PlatformLogo />
      <main className="m-auto flex w-full justify-center py-8">{children}</main>
      <Suspense fallback={null}>
        <LeaveIfSignedIn />
      </Suspense>
    </div>
  );
}

async function LeaveIfSignedIn() {
  if (await getOptionalUser()) redirect("/dashboard");
  return null;
}
