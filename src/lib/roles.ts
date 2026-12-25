export type Role = "admin" | "user";

/** Roles live in app_metadata, which only the service role key can change. */
export const roleOf = (user: { app_metadata?: Record<string, unknown> }): Role =>
  user.app_metadata?.role === "admin" ? "admin" : "user";

export const isBlocked = (user: { banned_until?: string }) =>
  !!user.banned_until && new Date(user.banned_until).getTime() > Date.now();
