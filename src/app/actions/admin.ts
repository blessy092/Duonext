"use server";

import { refresh } from "next/cache";
import { requireAdmin } from "@/lib/auth";
import { adminClient } from "@/lib/supabase/server";
import { newUserSchema, userActionSchema } from "@/validation/auth";
import type { FormState } from "./auth";

export async function createUser(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const values = { name: String(form.get("name") ?? ""), email: String(form.get("email") ?? "") };
  const input = newUserSchema.safeParse(Object.fromEntries(form));
  if (!input.success) return { error: input.error.issues[0].message, values };

  const { name, email, password, role } = input.data;
  const { error } = await adminClient().auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { name },
    app_metadata: { role },
  });
  if (error) {
    return { error: error.code === "email_exists" ? "That email already has an account." : "Could not add the user.", values };
  }
  refresh();
  return { message: `Added ${email}.` };
}

export async function changeUser(form: FormData) {
  const admin = await requireAdmin();
  const { id, change } = userActionSchema.parse(Object.fromEntries(form));
  // Stops an admin locking themselves out.
  if (id === admin.id) return;

  const attributes = {
    "make-admin": { app_metadata: { role: "admin" } },
    "make-user": { app_metadata: { role: "user" } },
    block: { ban_duration: "876000h" },
    unblock: { ban_duration: "none" },
  }[change];
  const { error } = await adminClient().auth.admin.updateUserById(id, attributes);
  if (error) throw new Error("Could not update the user.");
  refresh();
}
