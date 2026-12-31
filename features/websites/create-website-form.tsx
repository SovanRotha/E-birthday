"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";
import { TextField } from "@/components/ui/text-field";
import { ThemeCard } from "@/features/themes/theme-card";
import { ThemePicker } from "@/features/themes/theme-picker";
import { ApiError } from "@/lib/api/error";
import { useApiForm } from "@/hooks/use-api-form";
import { websiteService } from "@/services/website-service";
import type { Theme } from "@/types/theme";
import { type ChosenPhoto, PhotoField, choosePhoto } from "./photo-field";
import { ageToNumber, createWebsiteSchema } from "./schemas";

export function CreateWebsiteForm({ themes }: { themes: Theme[] }) {
  const router = useRouter();
  const [theme, setTheme] = useState(themes[0]);
  const [photo, setPhoto] = useState<ChosenPhoto | null>(null);
  const [created, setCreated] = useState(false);
  const [photoProblem, setPhotoProblem] = useState<{ id: number; message: string } | null>(null);
  const form = useApiForm({
    schema: createWebsiteSchema,
    defaultValues: { birthday_person_name: "", birthday_date: "", age: "" },
    onSubmit: async (input) => {
      const website = await websiteService.create({
        ...input,
        age: ageToNumber(input.age),
        theme_id: theme.id,
        // Most people celebrate where the owner lives; it can be changed later.
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      });
      setCreated(true);
      if (photo) {
        try {
          await websiteService.uploadImage(website.id, photo.file, "profile");
        } catch (error) {
          if (!(error instanceof ApiError)) throw error;
          setPhotoProblem({ id: website.id, message: error.fields.file ?? error.message });
          return;
        }
      }
      router.push(`/dashboard/websites/${website.id}`);
    },
  });
  const { reset } = form;

  // Next.js keeps this page alive after leaving it. Start empty on the next visit.
  useEffect(
    () => () => {
      reset();
      setCreated(false);
      setPhoto(null);
      setPhotoProblem(null);
    },
    [reset],
  );

  const name = useWatch({ control: form.control, name: "birthday_person_name" });

  return (
    <form
      onSubmit={form.submit}
      noValidate
      className="grid items-start gap-10 lg:grid-cols-[1fr_22rem] lg:gap-16"
    >
      <div className="space-y-6">
        {form.formError && <Notice tone="error">{form.formError}</Notice>}
        <TextField label="Their name" autoComplete="off" {...form.field("birthday_person_name")} />
        <TextField label="Birthday" type="date" {...form.field("birthday_date")} />
        <TextField
          label="Age they're turning (optional)"
          inputMode="numeric"
          autoComplete="off"
          hint="Leave it empty to keep it off the page."
          {...form.field("age")}
        />
        <ThemePicker themes={themes} selected={theme} onSelect={setTheme} />
        <PhotoField
          label="Main photo"
          hint="Optional. You can add many more on the next page."
          shape="round"
          src={photo?.url ?? null}
          onChoose={(file) => setPhoto(choosePhoto(file))}
          onRemove={() => setPhoto(null)}
        />
        {photoProblem ? (
          // The website exists by now, so submitting again would make a second one.
          <Notice tone="error">
            The website was created, but the photo wasn&apos;t saved: {photoProblem.message}{" "}
            <Link href={`/dashboard/websites/${photoProblem.id}`} className="font-medium underline">
              Continue to the website
            </Link>
          </Notice>
        ) : (
          <Button type="submit" pending={form.isSubmitting || created}>
            Create website
          </Button>
        )}
      </div>
      <ThemeCard
        key={theme.id}
        theme={theme}
        name={name.trim() || "Their name"}
        className="mx-auto max-w-sm"
      />
    </form>
  );
}
