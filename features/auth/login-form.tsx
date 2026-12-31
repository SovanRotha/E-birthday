"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { TextField } from "@/components/ui/text-field";
import { useApiForm } from "@/hooks/use-api-form";
import { authService } from "@/services/auth-service";
import { loginSchema } from "./schemas";
import { useEnterDashboard } from "./use-enter-dashboard";

export function LoginForm() {
  const { entering, enterDashboard } = useEnterDashboard();
  const form = useApiForm({
    schema: loginSchema,
    defaultValues: { email: "", password: "", remember: false },
    onSubmit: async (input) => {
      await authService.login(input);
      enterDashboard();
    },
  });

  return (
    <form onSubmit={form.submit} noValidate className="space-y-5">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      <TextField label="Email" type="email" autoComplete="email" {...form.field("email")} />
      <TextField
        label="Password"
        type="password"
        autoComplete="current-password"
        {...form.field("password")}
      />
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <label className="flex min-h-11 items-center gap-3 text-sm">
          <input type="checkbox" className="size-5 accent-blush" {...form.register("remember")} />
          Keep me signed in
        </label>
        <Link
          href="/forgot-password"
          className="inline-flex min-h-11 items-center text-sm text-blush hover:underline"
        >
          Forgot password?
        </Link>
      </div>
      <Button type="submit" pending={form.isSubmitting || entering} className="w-full">
        Sign in
      </Button>
    </form>
  );
}
