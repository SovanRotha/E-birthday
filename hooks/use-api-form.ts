"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { type DefaultValues, type FieldValues, type Path, useForm } from "react-hook-form";
import type { z } from "zod";
import { ApiError } from "@/lib/api/error";

interface Options<T extends FieldValues> {
  schema: z.ZodType<T, T>;
  defaultValues: DefaultValues<T>;
  /** Runs once the input is valid. Anything it throws is shown in the form. */
  onSubmit: (input: T) => Promise<void>;
}

/** A validated form that puts API errors next to the fields they belong to. */
export function useApiForm<T extends FieldValues>({ schema, defaultValues, onSubmit }: Options<T>) {
  const form = useForm<T, unknown, T>({ resolver: zodResolver(schema), defaultValues });

  const submit = form.handleSubmit(async (input) => {
    try {
      await onSubmit(input);
    } catch (error) {
      if (!(error instanceof ApiError)) throw error;

      // Section settings are nested under "content" in the API but flat in our forms.
      const known = Object.entries(error.fields)
        .map(([field, message]) => [field.replace(/^content\./, ""), message] as const)
        .filter(([field]) => field.split(".")[0] in input);
      known.forEach(([field, message], index) =>
        form.setError(field as Path<T>, { message }, { shouldFocus: index === 0 }),
      );
      if (known.length === 0) form.setError("root", { message: error.message });
    }
  });

  const { errors, isSubmitting } = form.formState;

  return {
    ...form,
    submit,
    isSubmitting,
    formError: errors.root?.message,
    /** Props for a <TextField>: registration plus its current error. */
    field: (name: Path<T>) => ({
      ...form.register(name),
      error: form.getFieldState(name, form.formState).error?.message,
    }),
  };
}
