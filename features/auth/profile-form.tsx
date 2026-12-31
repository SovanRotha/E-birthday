"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { TextField } from "@/components/ui/text-field";
import { useApiForm } from "@/hooks/use-api-form";
import { authService } from "@/services/auth-service";
import type { User } from "@/types/user";
import { profileSchema } from "./schemas";

export function ProfileForm({ user }: { user: User }) {
  const router = useRouter();
  const [saved, setSaved] = useState(user);
  const [success, setSuccess] = useState(false);
  const form = useApiForm({
    schema: profileSchema,
    defaultValues: { name: user.name, email: user.email, current_password: "" },
    onSubmit: async (input) => {
      setSuccess(false);
      const { data } = await authService.updateProfile(input);
      setSaved(data);
      form.reset({ name: data.name, email: data.email, current_password: "" });
      setSuccess(true);
      router.refresh();
    },
  });

  const email = useWatch({ control: form.control, name: "email" });
  const emailChanges = email.trim().toLowerCase() !== saved.email;

  return (
    <form onSubmit={form.submit} noValidate className="space-y-5">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      {success && !form.formState.isDirty && <Notice tone="success">Profile saved.</Notice>}
      <TextField label="Name" autoComplete="name" {...form.field("name")} />
      <TextField label="Email" type="email" autoComplete="email" {...form.field("email")} />
      {emailChanges && (
        <TextField
          label="Current password"
          type="password"
          autoComplete="current-password"
          hint="Needed to change your email."
          {...form.field("current_password")}
        />
      )}
      <Button type="submit" pending={form.isSubmitting} disabled={!form.formState.isDirty}>
        Save profile
      </Button>
    </form>
  );
}
