"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { TextField } from "@/components/ui/text-field";
import { useApiForm } from "@/hooks/use-api-form";
import { authService } from "@/services/auth-service";
import { forgotPasswordSchema } from "./schemas";

export function ForgotPasswordForm() {
  const [sent, setSent] = useState<string | null>(null);
  const form = useApiForm({
    schema: forgotPasswordSchema,
    defaultValues: { email: "" },
    onSubmit: async (input) => {
      setSent(null);
      setSent((await authService.forgotPassword(input)).message);
    },
  });

  return (
    <form onSubmit={form.submit} noValidate className="space-y-5">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      {sent && <Notice tone="success">{sent} It works for 60 minutes.</Notice>}
      <TextField label="Email" type="email" autoComplete="email" {...form.field("email")} />
      <Button type="submit" pending={form.isSubmitting} className="w-full">
        {sent ? "Send another link" : "Email me a reset link"}
      </Button>
    </form>
  );
}
