import "server-only";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { isBlocked, roleOf } from "@/lib/roles";
import { sessionClient } from "@/lib/supabase/server";

/** The signed-in user, verified with Supabase (not just read from the cookie). */
export async function getUser() {
  // Session checks compare against the clock, so they must run per request.
  await connection();
  const supabase = await sessionClient();
  const { data } = await supabase.auth.getUser();
  return data.user && !isBlocked(data.user) ? data.user : null;
}

export async function requireUser() {
  return (await getUser()) ?? redirect("/login");
}

export async function requireAdmin() {
  const user = await requireUser();
  return roleOf(user) === "admin" ? user : redirect("/account");
}
