"use client";

import { type ReactNode, createContext, use } from "react";
import type { BirthdayPage, SectionType } from "@/types/website";
import type { Music } from "./music/use-music";

/** A part of the page that the editor can select. */
export type PreviewItem = "opening" | "greeting" | SectionType;

interface PageContextValue {
  page: BirthdayPage;
  music: Music;
  /** Shown to the owner only: nothing can be sent or shared from here. */
  isPreview: boolean;
  /** Set in the editor's live preview: the part being worked on. */
  editing?: PreviewItem;
}

const PageContext = createContext<PageContextValue | null>(null);

export function PageProvider({ children, ...value }: PageContextValue & { children: ReactNode }) {
  return <PageContext value={value}>{children}</PageContext>;
}

export function usePage(): PageContextValue {
  const value = use(PageContext);
  if (!value) throw new Error("usePage must be used inside a birthday page");
  return value;
}
