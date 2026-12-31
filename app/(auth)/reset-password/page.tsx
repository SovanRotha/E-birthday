import type { Metadata } from "next";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { AuthPanel } from "@/features/auth/auth-panel";
import { BrokenResetLink, ResetPasswordForm } from "@/features/auth/reset-password-form";

export const metadata: Metadata = {
  title: "Choose a new password",
  // The address contains the reset token, so never pass it on to other sites.
  referrer: "no-referrer",
};

export default function ResetPasswordPage({ searchParams }: PageProps<"/reset-password">) {
  return (
    <AuthPanel title="Choose a new password" intro="You'll be signed out on every other device.">
      <Suspense fallback={<Skeleton className="h-64" />}>
        <ResetFromLink searchParams={searchParams} />
      </Suspense>
    </AuthPanel>
  );
}

async function ResetFromLink({ searchParams }: Pick<PageProps<"/reset-password">, "searchParams">) {
  const { token, email } = await searchParams;

  return typeof token === "string" && typeof email === "string" ? (
    <ResetPasswordForm token={token} email={email} />
  ) : (
    <BrokenResetLink message="This reset link is incomplete. Open it again from the email, or request a new one." />
  );
}
