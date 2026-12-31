"use client";

import {
  type ReactNode,
  createContext,
  use,
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";
import { useToasts } from "@/components/ui/toast";
import { withDesign } from "@/features/themes/design";
import type { Theme, ThemeConfiguration } from "@/types/theme";
import type { SectionType, Website, WebsiteSection } from "@/types/website";
import { editLook } from "./edits";
import { type EditorState, EditorStore } from "./editor-store";

interface Editor
  extends EditorState, Pick<EditorStore, "edit" | "setInvalid" | "discard" | "flush" | "refresh"> {
  themes: Theme[];
  theme: Theme;
  /** The theme with the owner's changes: what visitors see. */
  configuration: ThemeConfiguration;
  /** Changes the look. Whatever equals the theme keeps following the theme. */
  editConfiguration: (change: Partial<ThemeConfiguration>) => void;
  /** Confirms something in the corner of the screen. */
  notify: (message: string) => void;
  /**
   * Runs an action that saves by itself, such as an upload, then loads the result.
   * Reports problems instead of throwing. `expected` shows the result right away.
   */
  change: (
    action: () => Promise<unknown>,
    done?: string,
    expected?: (website: Website) => Website,
  ) => Promise<boolean>;
}

const EditorContext = createContext<Editor | null>(null);

export function EditorProvider({
  initialWebsite,
  themes,
  children,
}: {
  initialWebsite: Website;
  themes: Theme[];
  children: ReactNode;
}) {
  const [store] = useState(() => new EditorStore(initialWebsite));
  const state = useSyncExternalStore(store.subscribe, store.getState, store.getState);
  const { notify, reportProblem } = useToasts();
  const theme = state.website.theme ?? themes.find(({ is_default }) => is_default) ?? themes[0];

  // Nothing typed is lost: save when leaving, when the tab goes to the background and when back online.
  useEffect(() => {
    const save = () => void (store.hasUnsaved() && store.flush());
    const whenHidden = () => document.hidden && save();
    const warn = (event: BeforeUnloadEvent) => {
      if (!store.hasUnsaved()) return;
      save();
      event.preventDefault();
    };
    document.addEventListener("visibilitychange", whenHidden);
    window.addEventListener("beforeunload", warn);
    window.addEventListener("online", save);
    return () => {
      document.removeEventListener("visibilitychange", whenHidden);
      window.removeEventListener("beforeunload", warn);
      window.removeEventListener("online", save);
      save();
    };
  }, [store]);

  const change = useCallback<Editor["change"]>(
    async (action, done = "Saved.", expected) => {
      if (expected) store.expect(expected);
      try {
        await action();
        await store.refresh();
        notify(done);
        return true;
      } catch (error) {
        // Take back what was only expected. The problem itself is reported below.
        if (expected) await store.refresh().catch(() => {});
        reportProblem(error);
        return false;
      }
    },
    [notify, reportProblem, store],
  );

  const editor = useMemo<Editor>(() => {
    const configuration = withDesign(theme.configuration, state.website.design);
    return {
      ...state,
      themes,
      theme,
      configuration,
      editConfiguration: (part) => store.edit(editLook(theme, { ...configuration, ...part })),
      edit: store.edit,
      setInvalid: store.setInvalid,
      discard: store.discard,
      flush: store.flush,
      refresh: store.refresh,
      notify,
      change,
    };
  }, [change, notify, state, store, theme, themes]);

  return <EditorContext value={editor}>{children}</EditorContext>;
}

export function useEditor(): Editor {
  const editor = use(EditorContext);
  if (!editor) throw new Error("useEditor must be used inside an EditorProvider");
  return editor;
}

export function useSection<T extends SectionType>(type: T): Extract<WebsiteSection, { type: T }> {
  const { website } = useEditor();
  return website.sections.find((section) => section.type === type) as Extract<WebsiteSection, { type: T }>;
}
