import {
  CakeSlice,
  Clapperboard,
  Gift,
  Hourglass,
  Images,
  type LucideIcon,
  Mail,
  MessageCircleHeart,
  Milestone,
  PartyPopper,
  Sparkles,
  Type,
} from "lucide-react";
import type { PreviewItem } from "@/features/birthday/page-context";
import type { SectionType, Website } from "@/types/website";
import { toPageSection } from "./preview/to-page";

/** Every part of the page an owner can select, in words and pictures. */
export const parts: Record<PreviewItem, { name: string; icon: LucideIcon; text: string }> = {
  opening: { name: "Opening", icon: Sparkles, text: "The closed cover visitors see first." },
  greeting: { name: "Greeting", icon: Type, text: "The first words after opening the surprise." },
  countdown: {
    name: "Countdown",
    icon: Hourglass,
    text: "Counts down to the birthday, then celebrates all day long.",
  },
  cake: { name: "Cake", icon: CakeSlice, text: "Visitors light the candles, make a wish and blow them out." },
  gallery: {
    name: "Photos",
    icon: Images,
    text: "A gallery visitors can open full screen and swipe through.",
  },
  videos: {
    name: "Videos",
    icon: Clapperboard,
    text: "Upload videos, or link to YouTube and Vimeo. They play in front of the page.",
  },
  timeline: {
    name: "Story",
    icon: Milestone,
    text: "Memories along a line, with photos and videos. A new one goes where its date belongs.",
  },
  letter: { name: "Letter", icon: Mail, text: "A sealed envelope with your own words inside." },
  gifts: { name: "Gifts", icon: Gift, text: "Wrapped boxes that burst open to show what you put inside." },
  balloons: {
    name: "Balloons",
    icon: PartyPopper,
    text: "Each balloon hides one word. Popping them all spells out your message.",
  },
  wishes: {
    name: "Wishes",
    icon: MessageCircleHeart,
    text: "Visitors leave a message for the birthday. Nothing shows until you approve it.",
  },
};

const missing: Partial<Record<SectionType, string>> = {
  gallery: "Needs a photo",
  videos: "Needs a video",
  timeline: "Needs a memory",
  letter: "Needs your words",
  gifts: "Needs a gift",
  wishes: "Closed, with no wishes to show",
};

/** What a section still needs before visitors can see it, or null when it is ready. */
export function whatIsMissing(type: SectionType, website: Website): string | null {
  const section = website.sections.find((candidate) => candidate.type === type);
  return section && toPageSection(section, website) ? null : (missing[type] ?? null);
}

/** "3 wishes to read", or null when there are none. */
export function waitingWishes({ pending_wishes_count: count = 0 }: Pick<Website, "pending_wishes_count">) {
  return count > 0 ? `${count} ${count === 1 ? "wish" : "wishes"} to read` : null;
}
