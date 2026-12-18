import { authConfigured } from "@/lib/supabase/config";
import { sessionClient } from "@/lib/supabase/server";

export const LEVELS = ["intermediate", "advanced"] as const;
export type Level = (typeof LEVELS)[number];
export const isLevel = (v: string): v is Level => (LEVELS as readonly string[]).includes(v);

/** Current signed-in user (verified with Supabase), or null. */
export async function getUser() {
  if (!authConfigured()) return null;
  const supabase = await sessionClient();
  const { data } = await supabase.auth.getUser();
  return data.user ?? null;
}

const ADMIN_SESSION_HOURS = Number(process.env.ADMIN_SESSION_HOURS || 12);

/** Admin = the one configured email, confirmed, and signed in within the last ADMIN_SESSION_HOURS. */
export function adminState(user: { email?: string | null; email_confirmed_at?: string | null; last_sign_in_at?: string | null } | null) {
  const admin = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  if (!user || !admin || user.email?.toLowerCase() !== admin || !user.email_confirmed_at) return "no" as const;
  const last = user.last_sign_in_at ? Date.parse(user.last_sign_in_at) : 0;
  return Date.now() - last < ADMIN_SESSION_HOURS * 3600_000 ? ("yes" as const) : ("expired" as const);
}

export type Grant = { course_slug: string; level: string; expires_at: string };

/** Active (redeemed, not revoked, not expired) access for the signed-in user. */
export async function activeGrants(): Promise<Grant[]> {
  if (!authConfigured()) return [];
  const supabase = await sessionClient();
  const { data } = await supabase
    .from("access_codes")
    .select("course_slug, level, expires_at, revoked")
    .eq("revoked", false)
    .gt("expires_at", new Date().toISOString());
  return (data ?? []) as Grant[];
}

export const grantFor = (grants: Grant[], course: string, level: Level) =>
  grants.find((g) => g.course_slug === course && (g.level === level || g.level === "all")) ?? null;
