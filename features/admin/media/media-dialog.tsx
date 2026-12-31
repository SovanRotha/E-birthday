"use client";

import { Check, Copy, X } from "lucide-react";
import Link from "next/link";
import { type FormEvent, useState } from "react";
import { usePlatform } from "@/components/layout/platform-provider";
import { Button } from "@/components/ui/button";
import { buttonStyles } from "@/components/ui/button-styles";
import { ConfirmButton } from "@/components/ui/confirm-button";
import { FileButton } from "@/components/ui/file-button";
import { Modal } from "@/components/ui/modal";
import { RemoteImage } from "@/components/ui/remote-image";
import { TextField } from "@/components/ui/text-field";
import { useToasts } from "@/components/ui/toast";
import { formatSize } from "@/lib/format-size";
import { acceptedTypes } from "@/lib/upload-types";
import { adminService } from "@/services/admin-service";
import { websiteService } from "@/services/website-service";
import type { MediaRow } from "@/types/admin";
import { iconButton } from "../row-styles";
import { useAdminAction } from "../use-admin-action";
import { FolderField } from "./folder-field";
import { purposeNames } from "./names";

interface MediaDialogProps {
  item: MediaRow;
  folders: string[];
  onClose: () => void;
}

/** One file: a preview, where it is used, and everything that can be done with it. */
export function MediaDialog({ item, folders, onClose }: MediaDialogProps) {
  const platform = usePlatform();
  const { pending, run } = useAdminAction();
  const isLibrary = item.purpose === "library";
  // The logo and other pictures of the library are part of the settings that visitors get from a cache.
  const cached = isLibrary ? "platform" : undefined;

  const facts: Array<[string, string]> = [
    ["Collection", purposeNames[item.purpose]],
    ["Size", formatSize(item.size)],
    ["Type", item.mime_type],
    ...(item.width && item.height
      ? [["Dimensions", `${item.width} × ${item.height}`] satisfies [string, string]]
      : []),
    [
      "Uploaded",
      new Date(item.created_at).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }),
    ],
    ["Uploaded by", item.uploader?.name ?? "A deleted account"],
  ];

  return (
    <Modal
      onClose={onClose}
      aria-label={item.file_name}
      className="max-h-[calc(100dvh-2rem)] w-[min(56rem,calc(100vw-2rem))] overflow-y-auto rounded-panel border border-line bg-dusk p-5 text-white sm:p-7"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <h2 className="min-w-0 pt-1.5 text-xl leading-tight wrap-anywhere">{item.file_name}</h2>
        <button type="button" aria-label="Close" onClick={onClose} className={iconButton}>
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <div className="grid gap-7 md:grid-cols-2">
        <Preview item={item} />
        <div className="min-w-0 space-y-6">
          <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 text-sm">
            {facts.map(([name, value]) => (
              <div key={name} className="contents">
                <dt className="text-muted">{name}</dt>
                <dd className="wrap-anywhere">{value}</dd>
              </div>
            ))}
            {item.website && (
              <>
                <dt className="text-muted">Website</dt>
                <dd className="wrap-anywhere">
                  <Link
                    href={`/preview/${item.website.id}`}
                    prefetch={false}
                    className="text-blush underline-offset-4 hover:underline"
                  >
                    {item.website.birthday_person_name}
                  </Link>
                </dd>
              </>
            )}
          </dl>
          {isLibrary && <FilingForm item={item} folders={folders} />}
          <div className="flex flex-wrap gap-3">
            <CopyAddress url={item.url} />
            <FileButton
              accept={acceptedTypes(platform, item.type)}
              pending={pending}
              onFiles={([file]) =>
                run(() => adminService.replaceMedia(item.id, file), {
                  done: "File replaced everywhere it is used.",
                  cached,
                })
              }
            >
              Replace
            </FileButton>
            <ConfirmButton
              title="Delete this file?"
              text={
                item.website
                  ? `It disappears from the website for ${item.website.birthday_person_name}. This can't be undone.`
                  : "It disappears from every place that shows it, such as the logo or a song cover. This can't be undone."
              }
              confirm="Delete file"
              onConfirm={async () => {
                if (await run(() => websiteService.removePhoto(item.id), { done: "File deleted.", cached }))
                  onClose();
              }}
              className={buttonStyles(
                "secondary",
                "border-danger/60 text-danger hover:border-danger hover:text-danger",
              )}
            >
              Delete
            </ConfirmButton>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function Preview({ item }: { item: MediaRow }) {
  if (item.type === "audio") return <audio controls src={item.url} className="w-full self-start" />;
  if (item.type === "video") {
    return <video controls playsInline src={item.url} className="max-h-[60dvh] w-full rounded-xl bg-black" />;
  }
  return (
    <div className="relative h-[min(60dvh,24rem)] overflow-hidden rounded-xl bg-night">
      <RemoteImage
        src={item.url}
        alt={item.file_name}
        fill
        sizes="28rem"
        loading="eager"
        className="object-contain"
      />
    </div>
  );
}

function FilingForm({ item, folders }: { item: MediaRow; folders: string[] }) {
  const { pending, run } = useAdminAction();
  const [name, setName] = useState(item.file_name);
  const [folder, setFolder] = useState(item.folder ?? "");
  const changed = name.trim() !== item.file_name || folder.trim() !== (item.folder ?? "");

  function save(event: FormEvent) {
    event.preventDefault();
    void run(
      () => adminService.updateMedia(item.id, { file_name: name.trim(), folder: folder.trim() || null }),
      { done: "Saved." },
    );
  }

  return (
    <form onSubmit={save} className="space-y-4">
      <TextField
        label="Name"
        required
        maxLength={200}
        autoComplete="off"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <FolderField value={folder} folders={folders} onChange={setFolder} />
      <Button type="submit" variant="secondary" pending={pending} disabled={!changed}>
        Save name and folder
      </Button>
    </form>
  );
}

function CopyAddress({ url }: { url: string }) {
  const { notify } = useToasts();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      notify("Copying is blocked in this browser.");
    }
  }

  return (
    <Button variant="secondary" onClick={copy}>
      {copied ? <Check aria-hidden className="size-4" /> : <Copy aria-hidden className="size-4" />}
      {copied ? "Copied" : "Copy address"}
    </Button>
  );
}
