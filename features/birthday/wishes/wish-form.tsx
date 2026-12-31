"use client";

import { Camera, LoaderCircle, Send, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { z } from "zod";
import { useApiForm } from "@/hooks/use-api-form";
import { shrinkPhoto } from "@/lib/shrink-photo";
import { wishService } from "@/services/wish-service";
import { useCelebrate } from "../confetti";
import { usePage } from "../page-context";
import { ThemeButton } from "../theme-button";
import { Problem, ThemedField } from "./themed-field";

/** Mirrors StoreWishRequest in the API. */
const wishSchema = z.object({
  visitor_name: z.string().trim().min(1, "Enter your name.").max(100, "Use 100 characters or fewer."),
  message: z.string().trim().min(1, "Write your wish.").max(1000, "Use 1,000 characters or fewer."),
  homepage: z.string(),
});

const empty = { visitor_name: "", message: "", homepage: "" };

/** A visitor's wish. Once sent, it makes room for a thank-you. */
export function WishForm() {
  const { page, isPreview } = usePage();
  const celebrate = useCelebrate();
  const formRef = useRef<HTMLFormElement>(null);
  const thanksRef = useRef<HTMLParagraphElement>(null);
  const [photo, setPhoto] = useState<{ file: File; url: string } | null>(null);
  const [photoProblem, setPhotoProblem] = useState<string | null>(null);
  const [sentBy, setSentBy] = useState<string | null>(null);
  const [previewNote, setPreviewNote] = useState(false);

  const form = useApiForm({
    schema: wishSchema,
    defaultValues: empty,
    onSubmit: async (wish) => {
      if (isPreview) return setPreviewNote(true);

      await wishService.send(page.slug, { ...wish, image: photo?.file ?? null });
      const box = formRef.current?.getBoundingClientRect();
      if (box) celebrate({ x: box.left + box.width / 2, y: box.top + box.height / 2 });
      setSentBy(wish.visitor_name);
      setPhoto(null);
      form.reset(empty);
    },
  });

  useEffect(() => {
    if (sentBy) thanksRef.current?.focus();
  }, [sentBy]);

  const photoUrl = photo?.url;
  useEffect(() => {
    if (!photoUrl) return;
    return () => URL.revokeObjectURL(photoUrl);
  }, [photoUrl]);

  async function choosePhoto(chosen: File) {
    const file = await shrinkPhoto(chosen);
    setPhoto(file && { file, url: URL.createObjectURL(file) });
    setPhotoProblem(file ? null : "That file can't be used. Choose a JPG, PNG or WebP photo.");
  }

  if (sentBy) {
    return (
      <div className="rounded-theme border border-t-border bg-t-surface p-6 text-center sm:p-10">
        <p ref={thanksRef} tabIndex={-1} className="font-t-script text-4xl text-t-primary outline-none">
          Thank you, {sentBy}
        </p>
        <p className="mx-auto mt-3 mb-6 max-w-[44ch] text-t-muted">
          Your wish was sent. It appears here once it has been approved.
        </p>
        <ThemeButton quiet onClick={() => setSentBy(null)}>
          Write another
        </ThemeButton>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={form.submit}
      noValidate
      className="relative space-y-6 rounded-theme border border-t-border bg-t-surface p-5 text-left shadow-panel sm:p-8"
    >
      <Fields form={form} />

      <div>
        <div className="flex flex-wrap items-center gap-4">
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element -- a file on the visitor's own device
            <img src={photo.url} alt="Your photo" className="size-14 rounded-full object-cover" />
          )}
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-lg font-medium underline underline-offset-4 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-t-primary">
            <Camera aria-hidden className="size-5" />
            {photo ? "Change your photo" : "Add a photo of you (optional)"}
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp"
              className="sr-only"
              onChange={(event) => {
                const [file] = event.target.files ?? [];
                event.target.value = "";
                if (file) void choosePhoto(file);
              }}
            />
          </label>
          {photo && (
            <button
              type="button"
              aria-label="Remove your photo"
              onClick={() => setPhoto(null)}
              className="grid size-11 place-items-center rounded-full text-t-muted outline-t-primary hover:text-t-text"
            >
              <X aria-hidden className="size-5" />
            </button>
          )}
        </div>
        {photoProblem && <Problem>{photoProblem}</Problem>}
      </div>

      {form.formError && <Problem>{form.formError}</Problem>}
      {previewNote && (
        <p role="status" className="font-medium">
          This is a preview, so nothing was sent. Visitors can send wishes once the website is published.
        </p>
      )}
      <ThemeButton type="submit" disabled={form.isSubmitting} className="w-full sm:w-auto">
        {form.isSubmitting ? (
          <LoaderCircle aria-hidden className="size-5 animate-spin" />
        ) : (
          <Send aria-hidden className="size-5" />
        )}
        {form.isSubmitting ? "Sending" : "Send your wish"}
      </ThemeButton>
    </form>
  );
}

type Form = ReturnType<typeof useApiForm<z.infer<typeof wishSchema>>>;

function Fields({ form }: { form: Form }) {
  const { error: nameError, ...name } = form.field("visitor_name");
  const { error: messageError, ...message } = form.field("message");

  return (
    <>
      <ThemedField label="Your name" error={nameError}>
        {({ className, ...props }) => (
          <input {...props} {...name} autoComplete="name" maxLength={100} className={`${className} h-12`} />
        )}
      </ThemedField>
      <ThemedField label="Your wish" error={messageError}>
        {({ className, ...props }) => (
          <textarea
            {...props}
            {...message}
            rows={4}
            maxLength={1000}
            className={`${className} block field-sizing-content max-h-96 min-h-28 py-3 leading-relaxed`}
          />
        )}
      </ThemedField>
      {/* Only programs that fill in every field reach this one. The API then drops the wish. */}
      <div aria-hidden className="absolute size-px overflow-hidden [clip-path:inset(50%)]">
        <label>
          Leave this empty
          <input {...form.register("homepage")} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
    </>
  );
}
