import { z } from "zod";

export const songSchema = z.object({
  title: z.string().trim().min(1, "Enter a title.").max(200, "Use 200 characters or fewer."),
  artist: z.string().trim().max(200, "Use 200 characters or fewer."),
});
