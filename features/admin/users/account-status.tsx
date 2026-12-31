"use client";

import { Button } from "@/components/ui/button";
import { buttonStyles } from "@/components/ui/button-styles";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { Panel } from "@/components/ui/panel";
import { adminService } from "@/services/admin-service";
import type { UserRow } from "@/types/admin";
import { useAdminAction } from "../use-admin-action";

export function AccountStatus({ user }: { user: UserRow }) {
  const { pending, run } = useAdminAction();
  const active = user.status === "active";
  const set = (status: UserRow["status"], done: string) =>
    run(() => adminService.setUserStatus(user.id, status), { done });

  return (
    <Panel>
      <h2 className="text-2xl">Account</h2>
      <p className="mt-2 mb-6 max-w-[60ch] text-muted">
        {active
          ? "This person can sign in and make websites."
          : "This person can't sign in. Their published websites are still online."}
      </p>
      {active ? (
        <ConfirmButton
          title={`Deactivate ${user.name}?`}
          text="They are signed out everywhere and can't sign in again. Their published websites stay online: archive those separately if needed."
          confirm="Deactivate"
          onConfirm={() => set("inactive", "Account deactivated.")}
          className={buttonStyles(
            "secondary",
            "border-danger/60 text-danger hover:border-danger hover:text-danger",
          )}
        >
          Deactivate account
        </ConfirmButton>
      ) : (
        <Button variant="secondary" pending={pending} onClick={() => set("active", "Account activated.")}>
          Activate account
        </Button>
      )}
    </Panel>
  );
}
