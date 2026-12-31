export type UserRole = "super_admin" | "admin" | "user";

export type Permission =
  | "manage_websites"
  | "manage_media"
  | "manage_themes"
  | "manage_music"
  | "manage_users"
  | "manage_wishes"
  | "manage_settings";

export interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  permissions: Permission[];
  created_at: string;
}

export const isStaff = (user: User): boolean => user.role !== "user";
