"use client";

import { Clapperboard } from "lucide-react";
import { useState } from "react";
import { usePlatform } from "@/components/layout/platform-provider";
import { Button } from "@/components/ui/button";
import { ChoiceGroup } from "@/components/ui/choice-group";
import { DropArea } from "@/components/ui/drop-area";
import { FileButton } from "@/components/ui/file-button";
import { Notice } from "@/components/ui/notice";
import { TextArea } from "@/components/ui/text-area";
import { TextField } from "@/components/ui/text-field";
import { useApiForm } from "@/hooks/use-api-form";
import { ApiError } from "@/lib/api/error";
import { acceptedTypes, uploadHint } from "@/lib/upload-types";
import { websiteService } from "@/services/website-service";
import type { Video } from "@/types/website";
import { useEditor } from "../editor-context";
import { textOrNull, videoSchema } from "../schemas";

type Source = "file" | "url";

const sources: ReadonlyArray<{ value: Source; label: string }> = [
  { value: "file", label: "Upload" },
  { value: "url", label: "YouTube or Vimeo" },
];

/** Adds a video, or edits the words of the one passed in. */
export function VideoForm({ video, onDone }: { video?: Video; onDone: () => void }) {
  const { website, refresh, notify } = useEditor();
  const [source, setSource] = useState<Source>("file");
  const [file, setFile] = useState<File | null>(null);

  const form = useApiForm({
    schema: videoSchema,
    defaultValues: { url: "", title: video?.title ?? "", caption: video?.description ?? "" },
    onSubmit: async ({ url, title, caption }) => {
      const texts = { title: textOrNull(title), caption: textOrNull(caption) };

      if (video) {
        await websiteService.updateVideo(video.id, texts);
      } else {
        if (source === "file" && !file) throw new ApiError("Choose a video first.", 422);
        await websiteService.addVideo(website.id, source === "file" ? { file: file! } : { url }, texts);
      }

      await refresh();
      notify(video ? "Video saved." : "Video added.");
      onDone();
    },
  });

  const uploading = form.isSubmitting && !video && source === "file";

  return (
    <form onSubmit={form.submit} noValidate className="space-y-6 rounded-xl border border-line bg-night p-4">
      {form.formError && <Notice tone="error">{form.formError}</Notice>}
      {!video && (
        <>
          <ChoiceGroup label="Where is the video?" options={sources} value={source} onChange={setSource} />
          {source === "file" ? (
            <VideoFile file={file} disabled={form.isSubmitting} onChoose={setFile} />
          ) : (
            <TextField
              label="Link"
              type="url"
              inputMode="url"
              autoComplete="off"
              placeholder="https://"
              {...form.field("url")}
            />
          )}
        </>
      )}
      <TextField
        label="Title (optional)"
        hint={!video && source === "url" ? "Left empty, it takes the title it has there." : undefined}
        autoComplete="off"
        placeholder="A message from all of us"
        {...form.field("title")}
      />
      <TextArea label="Description (optional)" rows={3} {...form.field("caption")} />
      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" pending={form.isSubmitting}>
          {video ? "Save video" : uploading ? "Uploading" : "Add video"}
        </Button>
        <Button variant="ghost" onClick={onDone} disabled={form.isSubmitting}>
          Cancel
        </Button>
        <p role="status" className="w-full text-sm text-muted empty:hidden">
          {uploading && "Long videos take a while. Keep this page open until it's done."}
        </p>
      </div>
    </form>
  );
}

function VideoFile({
  file,
  disabled,
  onChoose,
}: {
  file: File | null;
  disabled: boolean;
  onChoose: (file: File) => void;
}) {
  const platform = usePlatform();

  return (
    <DropArea
      disabled={disabled}
      onFiles={([chosen]) => onChoose(chosen)}
      className="grid justify-items-center gap-3 p-5 text-center"
    >
      <Clapperboard aria-hidden className="size-8 text-blush" />
      <p className="text-sm wrap-anywhere">
        {file ? file.name : <span className="text-muted">{uploadHint(platform, "video")}</span>}
      </p>
      <FileButton
        accept={acceptedTypes(platform, "video")}
        pending={disabled}
        onFiles={([chosen]) => onChoose(chosen)}
      >
        {file ? "Choose another video" : "Choose a video"}
      </FileButton>
    </DropArea>
  );
}
