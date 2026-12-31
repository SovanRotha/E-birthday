import { designFrom } from "@/features/themes/design";
import { websiteService } from "@/services/website-service";
import type { Theme, ThemeConfiguration } from "@/types/theme";
import type { SectionType, Website, WebsiteSection } from "@/types/website";
import type { Edit } from "./editor-store";

/** Every change that is saved by itself while the owner works. */

type Field =
  | "birthday_person_name"
  | "birthday_date"
  | "timezone"
  | "age"
  | "greeting_title"
  | "greeting_message"
  | "visibility";

export const fieldKey = (field: Field) => `website.${field}`;

export function editField<F extends Field>(field: F, value: Website[F]): Edit {
  return {
    key: fieldKey(field),
    apply: (website) => ({ ...website, [field]: value }),
    send: async (id) => {
      const { birthday, next_birthday, default_greeting } = await websiteService.update(id, {
        [field]: value,
      });
      return { birthday, next_birthday, default_greeting };
    },
  };
}

/** The theme and the owner's changes to it are one value: a new theme starts without the old changes. */
export function editLook(theme: Theme, configuration: ThemeConfiguration = theme.configuration): Edit {
  const design = designFrom(theme.configuration, configuration);
  return {
    key: "website.look",
    apply: (website) => ({ ...website, theme, design }),
    send: async (id) => void (await websiteService.update(id, { theme_id: theme.id, design })),
  };
}

type SectionSettings<T extends SectionType> = Extract<WebsiteSection, { type: T }>;

export const sectionKey = (type: SectionType, setting: keyof WebsiteSection) => `section.${type}.${setting}`;

export function editSection<T extends SectionType, S extends "title" | "is_enabled" | "content">(
  type: T,
  setting: S,
  value: SectionSettings<T>[S],
): Edit {
  return {
    key: sectionKey(type, setting),
    apply: (website) => ({
      ...website,
      sections: website.sections.map((section) =>
        section.type === type ? ({ ...section, [setting]: value } as WebsiteSection) : section,
      ),
    }),
    send: async (id) => void (await websiteService.updateSection(id, type, { [setting]: value })),
  };
}

export function editOrder(types: SectionType[]): Edit {
  return {
    key: "sections.order",
    apply: (website) => ({
      ...website,
      sections: website.sections.toSorted((a, b) => types.indexOf(a.type) - types.indexOf(b.type)),
    }),
    send: async (id) => void (await websiteService.orderSections(id, types)),
  };
}

export const captionKey = (photoId: number) => `photo.${photoId}.caption`;

export function editCaption(photoId: number, caption: string | null): Edit {
  return {
    key: captionKey(photoId),
    apply: (website) => ({
      ...website,
      photos: website.photos.map((photo) => (photo.id === photoId ? { ...photo, caption } : photo)),
    }),
    send: async () => void (await websiteService.updatePhoto(photoId, { caption })),
  };
}
