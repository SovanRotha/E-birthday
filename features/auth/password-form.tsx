"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { TextField } from "@/components/ui/text-field";
import { useApiForm } from "@/hooks/use-api-form";
import { authService } from "@/services/auth-service";
import { passwordSchema } from "./schemas";

export function PasswordForm() {
  const [message, setMessage] = useState<string | null>(null);
  const form = useApiForm({
    schema: passwordSchema,
    defaultValues: { current_password: "", password: "", password_confirmation: "" },
    onSubmit: async (input) => {
      setMessage(null);
      const result = await authService.updatePassword(input);
      form.reset();
      setMessage(result.message);
    },
  });

  return (
    <form onSubmit={form.submit} noValidate className="space-y-5">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      {message && !form.formState.isDirty && <Notice tone="success">{message}</Notice>}
      <TextField
        label="Current password"
        type="password"
        autoComplete="current-password"
        {...form.field("current_password")}
      />
      <TextField
        label="New password"
        type="password"
        autoComplete="new-password"
        hint="At least 8 characters, with a letter and a number."
        {...form.field("password")}
      />
      <TextField
        label="Repeat new password"
        type="password"
        autoComplete="new-password"
        {...form.field("password_confirmation")}
      />
      <Button type="submit" pending={form.isSubmitting}>
        Change password
      </Button>
    </form>
  );
}
