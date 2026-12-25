"use server";

import { refresh } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { roleOf } from "@/lib/roles";
import { site } from "@/lib/site";
import { sessionClient } from "@/lib/supabase/server";
import { loginSchema, passwordSchema, profileSchema, registerSchema } from "@/validation/auth";

export type FormState = { error?: string; message?: string; values?: Record<string, string> };

export async function login(_: FormState, form: FormData): Promise<FormState> {
  const values = { email: String(form.get("email") ?? "") };
  const input = loginSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return { error: input.error.issues[0].message, values };

  const supabase = await sessionClient();
  const { data, error } = await supabase.auth.signInWithPassword(input.data);
  if (error) {
    const messages: Record<string, string> = {
      email_not_confirmed: "Please confirm your email first. Check your inbox.",
      user_banned: "This account has been blocked. Contact us for help.",
      invalid_credentials: "Wrong email or password.",
    };
    return { error: messages[error.code ?? ""] ?? "Could not log in. Please try again.", values };
  }
  redirect(roleOf(data.user) === "admin" ? "/admin" : "/account");
}

export async function register(_: FormState, form: FormData): Promise<FormState> {
  const values = { name: String(form.get("name") ?? ""), email: String(form.get("email") ?? "") };
  const input = registerSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return { error: input.error.issues[0].message, values };

  const { name, email, password } = input.data;
  const supabase = await sessionClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { name }, emailRedirectTo: `${site.url}/login` },
  });
  if (error) {
    return {
      error:
        error.code === "over_email_send_rate_limit"
          ? "Too many emails sent just now. Please try again later."
          : "Could not create the account. Please try again.",
      values,
    };
  }
  if (data.session) redirect("/account");
  return { message: "Check your email and open the confirmation link, then log in." };
}

export async function logout() {
  const supabase = await sessionClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect("/login");
}

export async function updateProfile(_: FormState, form: FormData): Promise<FormState> {
  await requireUser();
  const input = profileSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return { error: input.error.issues[0].message };

  const supabase = await sessionClient();
  const { error } = await supabase.auth.updateUser({ data: input.data });
  if (error) return { error: "Could not save your details." };
  refresh();
  return { message: "Saved." };
}

export async function changePassword(_: FormState, form: FormData): Promise<FormState> {
  await requireUser();
  const input = passwordSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return { error: input.error.issues[0].message };

  const supabase = await sessionClient();
  const { error } = await supabase.auth.updateUser({ password: input.data.password });
  if (error) return { error: error.code === "same_password" ? "Choose a new password." : "Could not change the password." };
  return { message: "Password changed." };
}
