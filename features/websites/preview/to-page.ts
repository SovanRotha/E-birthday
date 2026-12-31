import type { ThemeConfiguration } from "@/types/theme";
import type { BirthdayPage, PageSection, Website, WebsiteSection } from "@/types/website";

/**
 * The page as visitors would get it if everything were saved this moment. Follows
 * BirthdayPageResource in the API, which stays the only source for real visitors.
 */
export function toPage(website: Website, theme: ThemeConfiguration): BirthdayPage {
  const { music, default_greeting } = website;

  return {
    slug: website.slug,
    name: website.birthday_person_name,
    age: website.age,
    profile_image: website.profile_image,
    cover_image: website.cover_image,
    greeting_title: website.greeting_title ?? default_greeting.title,
    greeting_message: website.greeting_message ?? default_greeting.message,
    birthday: website.birthday,
    is_searchable: website.visibility === "public",
    theme,
    sections: website.sections
      .filter(({ is_enabled }) => is_enabled)
      .flatMap((section) => toPageSection(section, website) ?? []),
    music: music && {
      title: music.track.title,
      artist: music.track.artist,
      url: music.track.url,
      autoplay_enabled: music.autoplay_enabled,
    },
  };
}

/** Null when the section has nothing to show yet. */
export function toPageSection(section: WebsiteSection, website: Website): PageSection | null {
  const { title } = section;
  const { photos, videos, memories, gifts, approved_wishes } = website;

  switch (section.type) {
    case "gallery":
      return photos.length > 0 ? { type: "gallery", title, content: { ...section.content, photos } } : null;
    case "videos":
      return videos.length > 0 ? { type: "videos", title, content: { videos } } : null;
    case "timeline":
      return memories.length > 0 ? { type: "timeline", title, content: { memories } } : null;
    case "gifts":
      return gifts.length > 0 ? { type: "gifts", title, content: { gifts } } : null;
    case "letter":
      return section.content.body?.trim() ? { type: "letter", title, content: section.content } : null;
    case "wishes":
      return section.content.is_open || approved_wishes.wishes.length > 0
        ? { type: "wishes", title, content: { ...section.content, ...approved_wishes } }
        : null;
    case "countdown":
      return { type: "countdown", title, content: section.content };
    case "cake":
      return { type: "cake", title, content: section.content };
    case "balloons":
      return { type: "balloons", title, content: section.content };
  }
}
