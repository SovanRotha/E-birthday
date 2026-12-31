import type { Design, Theme, ThemeConfiguration } from "./theme";

export interface Photo {
  id: number;
  url: string;
  width: number | null;
  height: number | null;
  caption: string | null;
  is_featured: boolean;
}

export type GiftType = "text" | "image" | "video" | "link";

export interface Gift {
  id: number;
  title: string;
  description: string | null;
  gift_type: GiftType;
  media_url: string | null;
}

/** One moment on the "Our story" timeline. */
export interface Memory {
  id: number;
  title: string;
  description: string | null;
  event_date: string | null;
  image_url: string | null;
  /** A YouTube or Vimeo link. */
  video_url: string | null;
}

/** An uploaded video, or one on YouTube or Vimeo. */
export interface Video {
  id: number;
  url: string;
  title: string | null;
  description: string | null;
  thumbnail_url: string | null;
}

/** An approved wish from a visitor. */
export interface Wish {
  id: number;
  visitor_name: string;
  visitor_image: string | null;
  message: string;
  created_at: string;
}

/** The newest approved wishes. Visitors load the others when they ask for them. */
export interface ShownWishes {
  wishes: Wish[];
  has_more: boolean;
}

export interface MusicTrack {
  id: number;
  title: string;
  artist: string | null;
  url: string;
  cover_image: string | null;
  is_preset: boolean;
}

export type CakeDesign = "tiered" | "chocolate" | "berry";
export type GalleryLayout = "grid" | "masonry" | "polaroid";
export type LetterStyle = "classic" | "airmail" | "modern";

/** What an owner can set for each section. */
export interface SectionContent {
  countdown: Record<string, never>;
  cake: { design: CakeDesign; candles: number; wish_message: string | null };
  gallery: { layout: GalleryLayout };
  videos: Record<string, never>;
  letter: {
    style: LetterStyle;
    greeting: string | null;
    body: string | null;
    signature: string | null;
  };
  timeline: Record<string, never>;
  gifts: Record<string, never>;
  balloons: { message: string | null };
  /** Closed means no new wishes; approved ones stay. */
  wishes: { is_open: boolean; prompt: string | null };
}

export type SectionType = keyof SectionContent;

export type WebsiteSection = {
  [T in SectionType]: { type: T; title: string | null; content: SectionContent[T]; is_enabled: boolean };
}[SectionType];

/** When the page celebrates, without the birth year. */
export interface BirthdayDates {
  month: number;
  day: number;
  starts_at: string;
  ends_at: string;
}

export interface WebsiteSummary {
  id: number;
  slug: string;
  birthday_person_name: string;
  birthday_date: string;
  next_birthday: string;
  birthday: BirthdayDates;
  timezone: string;
  age: number | null;
  profile_image: string | null;
  cover_image: string | null;
  greeting_title: string | null;
  greeting_message: string | null;
  status: "draft" | "published" | "archived";
  /** The owner's own changes to the theme. */
  design: Design;
  visibility: "public" | "unlisted";
  published_at: string | null;
  updated_at: string;
  /** Wishes nobody has approved or rejected yet. */
  pending_wishes_count?: number;
  theme: Theme | null;
}

export interface Website extends WebsiteSummary {
  sections: WebsiteSection[];
  photos: Photo[];
  videos: Video[];
  memories: Memory[];
  gifts: Gift[];
  approved_wishes: ShownWishes;
  music: { track: MusicTrack; autoplay_enabled: boolean } | null;
  /** The platform's own wording, shown until the owner writes some. Null means defaultText. */
  default_greeting: { title: string | null; message: string | null };
  /** Set when staff look at someone else's website. */
  owner: { id: number; name: string; email: string } | null;
}

/** What a visitor receives: enabled sections that have something to show. */
export interface PageContent extends Omit<
  SectionContent,
  "gallery" | "videos" | "timeline" | "gifts" | "wishes"
> {
  gallery: SectionContent["gallery"] & { photos: Photo[] };
  timeline: { memories: Memory[] };
  gifts: { gifts: Gift[] };
  videos: { videos: Video[] };
  wishes: SectionContent["wishes"] & ShownWishes;
}

export type PageSection = {
  [T in SectionType]: { type: T; title: string | null; content: PageContent[T] };
}[SectionType];

export interface PageMusic {
  title: string;
  artist: string | null;
  url: string;
  autoplay_enabled: boolean;
}

export interface BirthdayPage {
  slug: string;
  name: string;
  age: number | null;
  profile_image: string | null;
  cover_image: string | null;
  greeting_title: string | null;
  greeting_message: string | null;
  birthday: BirthdayDates;
  is_searchable: boolean;
  theme: ThemeConfiguration;
  sections: PageSection[];
  music: PageMusic | null;
}
