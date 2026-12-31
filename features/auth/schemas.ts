import { z } from "zod";

/** Mirrors the Laravel form requests, which stay the source of truth. */
const name = z.string().trim().min(1, "Enter your name.").max(100, "Use 100 characters or fewer.");
const email = z.string().trim().pipe(z.email("Enter a valid email address."));
const newPassword = z
  .string()
  .min(8, "Use at least 8 characters.")
  .max(72, "Use 72 characters or fewer.")
  .regex(/\p{L}/u, "Include at least one letter.")
  .regex(/\p{N}/u, "Include at least one number.");

const passwordPair = { password: newPassword, password_confirmation: z.string() };
const samePassword = (value: { password: string; password_confirmation: string }) =>
  value.password === value.password_confirmation;
const mismatch = { path: ["password_confirmation"], error: "The passwords don't match." };

export const registerSchema = z.object({ name, email, ...passwordPair }).refine(samePassword, mismatch);

export const loginSchema = z.object({
  email,
  password: z.string().min(1, "Enter your password."),
  remember: z.boolean(),
});

export const forgotPasswordSchema = z.object({ email });

export const resetPasswordSchema = z.object(passwordPair).refine(samePassword, mismatch);

export const profileSchema = z.object({ name, email, current_password: z.string() });

export const passwordSchema = z
  .object({ current_password: z.string().min(1, "Enter your current password."), ...passwordPair })
  .refine(samePassword, mismatch);

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ProfileInput = z.infer<typeof profileSchema>;
export type PasswordInput = z.infer<typeof passwordSchema>;
