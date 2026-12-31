"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { buttonStyles } from "@/components/ui/button-styles";
import { Notice } from "@/components/ui/notice";
import { TextField } from "@/components/ui/text-field";
import { useApiForm } from "@/hooks/use-api-form";
import { ApiError } from "@/lib/api/error";
import { authService } from "@/services/auth-service";
import { resetPasswordSchema } from "./schemas";

export function ResetPasswordForm({ token, email }: { token: string; email: string }) {
  const [done, setDone] = useState<string | null>(null);
  const [linkProblem, setLinkProblem] = useState<string | null>(null);
  const form = useApiForm({
    schema: resetPasswordSchema,
    defaultValues: { password: "", password_confirmation: "" },
    onSubmit: async (input) => {
      try {
        setDone((await authService.resetPassword({ ...input, token, email })).message);
      } catch (error) {
        // The email field is not on screen; an error on it means the link is bad.
        if (error instanceof ApiError && error.fields.email) setLinkProblem(error.fields.email);
        else throw error;
      }
    },
  });

  if (done) {
    return (
      <div className="space-y-5">
        <Notice tone="success">{done}</Notice>
        <Link href="/login" className={buttonStyles("primary", "w-full")}>
          Sign in
        </Link>
      </div>
    );
  }

  if (linkProblem) return <BrokenResetLink message={linkProblem} />;

  return (
    <form onSubmit={form.submit} noValidate className="space-y-5">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      {/* Lets password managers save the new password against the right account. */}
      <input type="email" name="email" autoComplete="username" value={email} readOnly hidden />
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
      <Button type="submit" pending={form.isSubmitting} className="w-full">
        Save new password
      </Button>
    </form>
  );
}

export function BrokenResetLink({ message }: { message: string }) {
  return (
    <div className="space-y-5">
      <Notice tone="error">{message}</Notice>
      <Link href="/forgot-password" className={buttonStyles("primary", "w-full")}>
        Request a new link
      </Link>
    </div>
  );
}
