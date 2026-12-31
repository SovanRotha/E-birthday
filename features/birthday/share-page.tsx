"use client";

import { Share2, X } from "lucide-react";
import { useState } from "react";
import { Modal } from "@/components/ui/modal";
import { SharePanel } from "@/features/sharing/share-panel";
import { usePage } from "./page-context";
import { ThemeButton } from "./theme-button";

/** Lets visitors invite others to the page. */
export function SharePage() {
  const { page } = usePage();
  const [open, setOpen] = useState(false);

  return (
    <div className="mb-10">
      <ThemeButton quiet onClick={() => setOpen(true)} className="text-base">
        <Share2 aria-hidden className="size-5" />
        Share this page
      </ThemeButton>
      {open && (
        <Modal
          onClose={() => setOpen(false)}
          aria-label="Share this page"
          className="max-h-[92dvh] w-[min(24rem,calc(100vw-2rem))] overflow-y-auto rounded-theme border border-t-border bg-t-surface text-left text-base text-t-text"
        >
          <div className="p-5 sm:p-6">
            <div className="mb-3 flex items-center justify-between gap-4">
              <h2 className="font-t-heading text-2xl font-semibold">Share this page</h2>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="-mr-2 grid size-11 shrink-0 place-items-center rounded-full text-t-muted outline-t-primary hover:text-t-text"
              >
                <X aria-hidden className="size-5" />
              </button>
            </div>
            <SharePanel slug={page.slug} name={page.name} />
          </div>
        </Modal>
      )}
    </div>
  );
}
