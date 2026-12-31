import { z } from "zod";

/** Mirrors the Laravel form requests. Form fields are text; numbers are converted when sent. */
const name = z.string().trim().min(1, "Enter their name.").max(100, "Use 100 characters or fewer.");
const birthday = z
  .string()
  .min(1, "Choose their birthday.")
  // Typing a year passes through years like 0019.
  .refine((value) => value > "1900-01-01", "Enter the full year of their birth.");
const age = z
  .string()
  .trim()
  .refine(
    (value) => value === "" || (/^\d{1,3}$/.test(value) && Number(value) <= 150),
    "Enter an age from 0 to 150.",
  );

export const createWebsiteSchema = z.object({ birthday_person_name: name, birthday_date: birthday, age });

/** Fields that save themselves are checked one by one. */
export const fieldSchemas = {
  name,
  birthday,
  age,
  color: z.string().regex(/^#[0-9a-f]{6}$/i, "Use a color like #E9A6B7."),
  /** Balloons hold one word each. */
  balloonMessage: z
    .string()
    .refine((value) => value.trim().split(/\s+/).length <= 8, "Use up to 8 words, one for each balloon."),
};

export const addressSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(3, "Use at least 3 characters.")
    .max(120, "Use 120 characters or fewer.")
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lower-case letters, numbers and single hyphens."),
});

export const memorySchema = z.object({
  title: z.string().trim().min(1, "Name the memory.").max(200, "Use 200 characters or fewer."),
  event_date: z.string(),
  description: z.string().max(2000, "Use 2,000 characters or fewer."),
  video_url: z.string().trim(),
});

export const giftSchema = z.object({
  title: z.string().trim().min(1, "Name the box.").max(200, "Use 200 characters or fewer."),
  description: z.string().max(2000, "Use 2,000 characters or fewer."),
  url: z.string().trim(),
});

export const videoSchema = z.object({
  url: z.string().trim(),
  title: z.string().trim().max(200, "Use 200 characters or fewer."),
  caption: z.string().max(1000, "Use 1,000 characters or fewer."),
});

export const ageToNumber = (value: string): number | null => (value.trim() === "" ? null : Number(value));
/** Empty text means "use the default wording", which the API stores as null. */
export const textOrNull = (value: string): string | null => value.trim() || null;
/** The same while typing: keeps the space after a word that is about to be followed by another. */
export const typedOrNull = (value: string): string | null => (value.trim() === "" ? null : value);
