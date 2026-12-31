import type { Metadata } from "next";
import { Suspense } from "react";
import { Panel } from "@/components/ui/panel";
import { Skeleton } from "@/components/ui/skeleton";
import { PasswordForm } from "@/features/auth/password-form";
import { ProfileForm } from "@/features/auth/profile-form";
import { requireUser } from "@/lib/auth";

export const metadata: Metadata = { title: "Profile" };

export default function ProfilePage() {
  return (
    <>
      <h1 className="mb-8 text-4xl leading-tight">Profile</h1>
      <Suspense fallback={<Skeleton className="h-96 rounded-panel" />}>
        <ProfileForms />
      </Suspense>
    </>
  );
}

async function ProfileForms() {
  const user = await requireUser();

  return (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Panel aria-labelledby="details-heading">
        <h2 id="details-heading" className="mb-6 text-2xl">
          Your details
        </h2>
        <ProfileForm user={user} />
      </Panel>
      <Panel aria-labelledby="password-heading">
        <h2 id="password-heading" className="mb-6 text-2xl">
          Change password
        </h2>
        <PasswordForm />
      </Panel>
    </div>
  );
}
