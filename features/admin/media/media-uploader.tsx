"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { usePlatform } from "@/components/layout/platform-provider";
import { DropArea } from "@/components/ui/drop-area";
import { FileButton } from "@/components/ui/file-button";
import { Notice } from "@/components/ui/notice";
import { useToasts } from "@/components/ui/toast";
import { ApiError } from "@/lib/api/error";
import { acceptedTypes, uploadHint } from "@/lib/upload-types";
import { adminService } from "@/services/admin-service";
import { FolderField } from "./folder-field";

/** Adds files to the platform's own library, one after another. */
export function MediaUploader({ folders }: { folders: string[] }) {
  const router = useRouter();
  const platform = usePlatform();
  const { notify } = useToasts();
  const [folder, setFolder] = useState("");
  const [progress, setProgress] = useState<{ current: number; total: number } | null>(null);
  const [problems, setProblems] = useState<string[]>([]);

  async function upload(files: File[]) {
    setProblems([]);
    let added = 0;
    for (const [index, file] of files.entries()) {
      setProgress({ current: index + 1, total: files.length });
      try {
        await adminService.uploadMedia(file, folder.trim() || null);
        added += 1;
      } catch (error) {
        if (!(error instanceof ApiError)) throw error;
        setProblems((current) => [...current, `${file.name}: ${error.fields.file ?? error.message}`]);
      }
    }
    setProgress(null);
    if (added > 0) {
      notify(added === 1 ? "File added to the library." : `${added} files added to the library.`);
      router.refresh();
    }
  }

  return (
    <section aria-label="Add to the library" className="mb-8">
      <DropArea
        disabled={progress !== null}
        onFiles={upload}
        className="flex flex-wrap items-end gap-x-6 gap-y-4 p-5"
      >
        <FolderField value={folder} folders={folders} onChange={setFolder} className="w-full sm:w-72" />
        <FileButton
          multiple
          accept={acceptedTypes(platform, "image", "video", "audio")}
          pending={progress !== null}
          onFiles={upload}
        >
          {progress ? `Uploading ${progress.current} of ${progress.total}` : "Upload files"}
        </FileButton>
        <p className="w-full text-sm text-muted">
          Images: {uploadHint(platform, "image")}. Videos: {uploadHint(platform, "video")}. Audio:{" "}
          {uploadHint(platform, "audio")}.
        </p>
      </DropArea>
      {problems.length > 0 && (
        <div className="mt-4">
          <Notice tone="error">
            <ul>
              {problems.map((problem) => (
                <li key={problem} className="wrap-anywhere">
                  {problem}
                </li>
              ))}
            </ul>
          </Notice>
        </div>
      )}
    </section>
  );
}
