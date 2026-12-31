import type { ApiPage } from "./api";
import type { Platform, UploadKind } from "./platform";
import type { Theme } from "./theme";
import type { Permission, UserRole } from "./user";
import type { WebsiteSummary } from "./website";

export type WebsiteStatus = WebsiteSummary["status"];
export type WishStatus = "pending" | "approved" | "rejected";

interface WebsiteRef {
  id: number;
  slug: string;
  birthday_person_name: string;
}

interface PersonRef {
  id: number;
  name: string;
}

export interface WebsiteRow extends WebsiteRef {
  birthday_date: string;
  profile_image: string | null;
  status: WebsiteStatus;
  visibility: "public" | "unlisted";
  created_at: string;
  updated_at: string;
  theme: string | null;
  owner?: PersonRef & { email: string };
}

export interface UserRow extends PersonRef {
  email: string;
  role: UserRole;
  status: "active" | "inactive";
  permissions?: Permission[];
  websites_count: number;
  created_at: string;
}

export type MediaPurpose = "gallery" | "profile" | "gift" | "cover" | "memory" | "video" | "wish" | "library";

export interface MediaRow {
  id: number;
  type: UploadKind;
  purpose: MediaPurpose;
  folder: string | null;
  file_name: string;
  url: string;
  size: number;
  mime_type: string;
  width: number | null;
  height: number | null;
  created_at: string;
  uploader: PersonRef | null;
  website: WebsiteRef | null;
}

export interface MediaPage extends ApiPage<MediaRow> {
  folders: string[];
}

export interface MusicRow {
  id: number;
  title: string;
  artist: string | null;
  url: string;
  cover_image: string | null;
  is_active: boolean;
  /** Null for the platform's own songs. */
  uploader: PersonRef | null;
  websites_count: number;
  created_at: string;
}

export interface ThemeRow extends Theme {
  is_active: boolean;
  websites_count: number;
}

export interface WishRow {
  id: number;
  visitor_name: string;
  visitor_image: string | null;
  message: string;
  status: WishStatus;
  created_at: string;
  website: WebsiteRef;
}

export interface WishPage extends ApiPage<WishRow> {
  websites: WebsiteRef[];
}

export interface ActivityRow {
  id: number;
  action: string;
  subject_id: number | null;
  subject_label: string | null;
  user: PersonRef | null;
  created_at: string;
}

export interface DailyCount {
  date: string;
  websites: number;
  users: number;
}

export interface Overview {
  websites: Partial<Record<WebsiteStatus, number>>;
  wishes: Partial<Record<WishStatus, number>>;
  users: number;
  media: { count: number; bytes: number };
  daily: DailyCount[];
  /** Null without permission to manage websites. */
  recently_created: WebsiteRow[] | null;
  recently_updated: WebsiteRow[] | null;
  activity: ActivityRow[];
}

export interface Settings extends Platform {
  greeting_title: string | null;
  greeting_message: string | null;
  default_theme_id: number;
  options: { ceiling_mb: Record<UploadKind, number>; types: Record<UploadKind, string[]> };
}
