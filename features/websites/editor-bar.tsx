"use client";

import { ArrowLeft, Check, CloudOff, ExternalLink, Eye, LoaderCircle, TriangleAlert } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type MouseEvent, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { buttonStyles } from "@/components/ui/button-styles";
import { useEditor } from "./editor-context";
import { useEditorView } from "./editor-view";
import { StatusLabel } from "./status-label";
import { usePublishing } from "./use-publishing";

/** Whose website it is, whether everything is saved, and the way to visitors. */
export function EditorBar() {
  const { website, status, problem, flush } = useEditor();
  const { openTool } = useEditorView();
  const { pending, setPublished } = usePublishing();
  const router = useRouter();
  const previewPath = `/preview/${website.id}`;

  // Out of habit many people press this to save. The browser would offer to download the page.
  useEffect(() => {
    function save(event: KeyboardEvent) {
      if (event.key !== "s" || !(event.metaKey || event.ctrlKey)) return;
      event.preventDefault();
      void flush();
    }
    window.addEventListener("keydown", save);
    return () => window.removeEventListener("keydown", save);
  }, [flush]);

  /** The full preview reads what is saved, so save the last words first. */
  async function openPreview(event: MouseEvent) {
    if (status === "saved" || event.metaKey || event.ctrlKey) return;
    event.preventDefault();
    if (await flush()) router.push(previewPath);
  }

  return (
    <header className="shrink-0 border-b border-line bg-night">
      <div className="flex items-center gap-2 px-2 py-2 sm:gap-3 sm:px-4">
        <Link
          href={website.owner ? "/admin/websites" : "/dashboard"}
          aria-label="Back to all websites"
          className="grid size-11 shrink-0 place-items-center rounded-lg text-muted hover:text-white"
        >
          <ArrowLeft aria-hidden className="size-5" />
        </Link>
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-lg leading-tight sm:text-xl">{website.birthday_person_name}</h1>
          <div className="flex items-center gap-4">
            <span className="max-sm:hidden">
              <StatusLabel status={website.status} />
            </span>
            <SaveStatus />
          </div>
        </div>
        <Link
          href={previewPath}
          prefetch={false}
          onClick={openPreview}
          aria-label="Preview"
          className={buttonStyles("ghost", "shrink-0")}
        >
          <Eye aria-hidden className="size-4" />
          <span className="max-sm:hidden">Preview</span>
        </Link>
        {website.status === "draft" && (
          <Button
            pending={pending}
            className="shrink-0"
            onClick={async () => {
              // The link to share is there.
              if (await setPublished(true)) openTool("settings");
            }}
          >
            Publish
          </Button>
        )}
        {website.status === "published" && (
          <a
            href={`/birthday/${website.slug}`}
            target="_blank"
            rel="noopener"
            className={buttonStyles("secondary", "shrink-0")}
          >
            Visit
            <ExternalLink aria-hidden className="size-4" />
          </a>
        )}
      </div>
      {website.owner && (
        <p className="border-t border-line px-4 py-2 text-sm wrap-anywhere text-gold">
          You are editing the website of {website.owner.name} ({website.owner.email})
        </p>
      )}
      {status === "problem" && (
        <div
          role="alert"
          className="flex flex-wrap items-center gap-x-4 border-t border-danger/50 bg-danger/10 px-4 py-1 text-sm text-danger"
        >
          <p className="min-w-0 flex-1 py-2">Not saved. {problem}</p>
          <Button variant="ghost" onClick={() => flush()}>
            Try again
          </Button>
        </div>
      )}
    </header>
  );
}

function SaveStatus() {
  const { status, invalid } = useEditor();
  const [Icon, text] =
    status === "problem"
      ? ([CloudOff, "Not saved"] as const)
      : status === "saving"
        ? ([LoaderCircle, "Saving…"] as const)
        : invalid.size > 0
          ? ([TriangleAlert, "Check the marked field"] as const)
          : ([Check, "Saved"] as const);

  return (
    <p role="status" className="flex items-center gap-1.5 text-sm text-muted">
      <Icon aria-hidden className={status === "saving" ? "size-3.5 animate-spin" : "size-3.5"} />
      {text}
    </p>
  );
}
