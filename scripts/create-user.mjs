// Creates a confirmed account, or changes the role of an existing one.
// Usage: npm run create-user -- admin you@example.com
import { randomBytes } from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const [role, email] = process.argv.slice(2);
if (!["admin", "user"].includes(role) || !email?.includes("@")) {
  console.error("Usage: npm run create-user -- <admin|user> <email>");
  process.exit(1);
}

const { auth } = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const password = randomBytes(12).toString("base64url");
const created = await auth.admin.createUser({ email, password, email_confirm: true, app_metadata: { role } });

if (!created.error) {
  console.log(`Created ${role} ${email}\nTemporary password: ${password}\nChange it under My account after logging in.`);
} else if (created.error.code === "email_exists") {
  let existing;
  for (let page = 1; !existing; page++) {
    const { data, error } = await auth.admin.listUsers({ page, perPage: 1000 });
    if (error) throw error;
    existing = data.users.find((u) => u.email === email.toLowerCase());
    if (data.users.length < 1000) break;
  }
  if (!existing) throw new Error("Account exists but was not found.");
  const { error } = await auth.admin.updateUserById(existing.id, { app_metadata: { role } });
  if (error) throw error;
  console.log(`${email} is now ${role}. Password unchanged.`);
} else {
  console.error(created.error.message);
  process.exit(1);
}
