"use client";

import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { TextField } from "@/components/ui/text-field";
import { useApiForm } from "@/hooks/use-api-form";
import { authService } from "@/services/auth-service";
import { registerSchema } from "./schemas";
import { useEnterDashboard } from "./use-enter-dashboard";

export function RegisterForm() {
  const { entering, enterDashboard } = useEnterDashboard();
  const form = useApiForm({
    schema: registerSchema,
    defaultValues: { name: "", email: "", password: "", password_confirmation: "" },
    onSubmit: async (input) => {
      await authService.register(input);
      enterDashboard();
    },
  });

  return (
    <form onSubmit={form.submit} noValidate className="space-y-5">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      <TextField label="Your name" autoComplete="name" {...form.field("name")} />
      <TextField label="Email" type="email" autoComplete="email" {...form.field("email")} />
      <TextField
        label="Password"
        type="password"
        autoComplete="new-password"
        hint="At least 8 characters, with a letter and a number."
        {...form.field("password")}
      />
      <TextField
        label="Repeat password"
        type="password"
        autoComplete="new-password"
        {...form.field("password_confirmation")}
      />
      <Button type="submit" pending={form.isSubmitting || entering} className="w-full">
        Create account
      </Button>
    </form>
  );
}
