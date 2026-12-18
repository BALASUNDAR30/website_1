"use server";
import { revalidatePath } from "next/cache";
import { getUser } from "@/lib/auth";
import { mailOwner } from "@/lib/mail";
import { serviceClient } from "@/lib/supabase/admin";
import { authConfigured } from "@/lib/supabase/config";

export type RedeemState = { ok: boolean; message: string };

// Best-effort brake against code guessing (per server instance).
const tries = new Map<string, { n: number; t: number }>();
const limited = (id: string) => {
  const now = Date.now();
  const r = tries.get(id);
  if (!r || now - r.t > 15 * 60_000) { tries.set(id, { n: 1, t: now }); return false; }
  r.n += 1;
  return r.n > 8;
};

const INVALID = "This code is not valid, or it has already been used. Check it and try again.";

export async function redeemCode(_: RedeemState, fd: FormData): Promise<RedeemState> {
  if (!authConfigured()) return { ok: false, message: "Course access is not set up on this site yet." };
  const user = await getUser();
  if (!user) return { ok: false, message: "Please log in first." };
  if (limited(user.id)) return { ok: false, message: "Too many attempts. Please wait a few minutes and try again." };

  const raw = String(fd.get("code") ?? "").toUpperCase().replace(/[^A-Z0-9]/g, "");
  if (raw.length !== 12) return { ok: false, message: INVALID };
  const code = `${raw.slice(0, 4)}-${raw.slice(4, 8)}-${raw.slice(8)}`;

  const db = serviceClient();
  const { data: row } = await db.from("access_codes").select("id, course_slug, level, duration_days, redeemed_by, revoked").eq("code", code).maybeSingle();
  if (!row || row.revoked || row.redeemed_by) return { ok: false, message: INVALID };

  const now = new Date();
  const expires = new Date(now.getTime() + row.duration_days * 86_400_000);
  // The conditions make this a single atomic claim: only one learner can ever win a code.
  const { data: won } = await db
    .from("access_codes")
    .update({ redeemed_by: user.id, redeemed_at: now.toISOString(), expires_at: expires.toISOString() })
    .eq("id", row.id)
    .is("redeemed_by", null)
    .eq("revoked", false)
    .select("id");
  if (!won?.length) return { ok: false, message: INVALID };

  await mailOwner(
    "Course access code used",
    `<p><b>${user.email}</b> redeemed code <b>${code}</b> for <b>${row.course_slug}</b> (${row.level}).</p><p>Access runs until ${expires.toUTCString()}.</p>`,
  );
  revalidatePath("/account");
  return { ok: true, message: `Unlocked. Your access runs until ${expires.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.` };
}
