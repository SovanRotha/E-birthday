import { swapped } from "@/lib/swapped";
import type { SectionType } from "@/types/website";
import { useEditor } from "./editor-context";
import { editOrder, editSection } from "./edits";

/** Which sections are on the page, in which order. Removing one keeps everything in it. */
export function useSections() {
  const { website, edit } = useEditor();
  const types = (shown: boolean) =>
    website.sections.filter(({ is_enabled }) => is_enabled === shown).map(({ type }) => type);
  const shown = types(true);
  const hidden = types(false);

  const reorder = (order: SectionType[]) => edit(editOrder([...order, ...hidden]));

  return {
    shown,
    hidden,
    reorder,
    move: (type: SectionType, step: 1 | -1) => {
      const index = shown.indexOf(type);
      if (index < 0 || !shown[index + step]) return;
      reorder(swapped(shown, index, index + step));
    },
    add: (type: SectionType) => {
      edit(editSection(type, "is_enabled", true));
      edit(editOrder([...shown, type, ...hidden.filter((other) => other !== type)]));
    },
    remove: (type: SectionType) => edit(editSection(type, "is_enabled", false)),
  };
}
