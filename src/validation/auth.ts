import { z } from "zod";

const email = z.email("Enter a valid email address.").trim();
const password = z.string().min(8, "Password must be at least 8 characters.").max(72, "Password is too long.");
const name = z.string().trim().min(2, "Enter your name.").max(80, "Name is too long.");
const phone = z.string().trim().regex(/^(\+?[0-9 ]{10,15})?$/, "Enter a valid phone number.");

export const loginSchema = z.object({ email, password: z.string().min(1, "Enter your password.") });
export const registerSchema = z.object({ name, email, password });
export const profileSchema = z.object({ name, phone });
export const passwordSchema = z
  .object({ password, confirm: z.string() })
  .refine((v) => v.password === v.confirm, { message: "The passwords do not match." });
export const newUserSchema = registerSchema.extend({ role: z.enum(["admin", "user"]) });
export const userActionSchema = z.object({
  id: z.uuid(),
  change: z.enum(["make-admin", "make-user", "block", "unblock"]),
});
