"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { Panel } from "@/components/ui/panel";
import { adminService } from "@/services/admin-service";
import type { UserRow } from "@/types/admin";
import type { Permission, UserRole } from "@/types/user";
import { useAdminAction } from "../use-admin-action";

const permissionNames: ReadonlyArray<[Permission, string, string]> = [
  ["manage_websites", "Websites", "Edit, archive and delete anyone's website"],
  ["manage_users", "Users", "See accounts and deactivate regular users"],
  ["manage_wishes", "Wishes", "Approve, reject and delete wishes"],
  ["manage_media", "Media", "Manage every uploaded file"],
  ["manage_music", "Music", "Manage the song library and uploads"],
  ["manage_themes", "Themes", "Create and change themes"],
  ["manage_settings", "Settings", "Change platform settings and maintenance"],
];

const explanations: Record<UserRole, string> = {
  user: "Makes and manages their own websites. No access to the admin area.",
  admin: "Uses the parts of the admin area chosen below.",
  super_admin: "Can do everything, including changing roles and other staff accounts.",
};

/** Only super admins get to see this. */
export function RoleForm({ user }: { user: UserRow }) {
  const { pending, run } = useAdminAction();
  const [role, setRole] = useState(user.role);
  const [permissions, setPermissions] = useState<Permission[]>(
    user.role === "admin" ? (user.permissions ?? []) : [],
  );

  function save(event: FormEvent) {
    event.preventDefault();
    void run(() => adminService.setUserRole(user.id, role, role === "admin" ? permissions : []), {
      done: "Role saved.",
    });
  }

  return (
    <Panel>
      <h2 className="mb-6 text-2xl">Role</h2>
      <form onSubmit={save} className="space-y-6">
        <ChoiceGroup
          label="What this person can do"
          value={role}
          onChange={setRole}
          options={[
            { value: "user", label: "User" },
            { value: "admin", label: "Admin" },
            { value: "super_admin", label: "Super admin" },
          ]}
        />
        <p className="text-sm text-muted">{explanations[role]}</p>
        {role === "admin" && (
          <fieldset>
            <legend className="mb-3 text-sm font-medium">Areas</legend>
            <div className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
              {permissionNames.map(([permission, label, hint]) => (
                <Checkbox
                  key={permission}
                  label={label}
                  hint={hint}
                  checked={permissions.includes(permission)}
                  onChange={(checked) =>
                    setPermissions((current) =>
                      checked ? [...current, permission] : current.filter((item) => item !== permission),
                    )
                  }
                />
              ))}
            </div>
          </fieldset>
        )}
        <Button type="submit" pending={pending}>
          Save role
        </Button>
      </form>
    </Panel>
  );
}
