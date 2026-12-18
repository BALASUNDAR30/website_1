"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { safeNext } from "@/lib/safe-next";
import { authConfigured } from "@/lib/supabase/config";
import { sessionClient } from "@/lib/supabase/server";

export type LoginState = { ok: boolean; message: string };

export async function sendLoginLink(_: LoginState, fd: FormData): Promise<LoginState> {
  if (!authConfigured()) return { ok: false, message: "Login is not set up on this site yet." };
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return { ok: false, message: "Please enter a valid email address." };
  const next = safeNext(fd.get("next"));
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? (host?.startsWith("localhost") ? "http" : "https");
  const supabase = await sessionClient();
  const { error } = await supabase.auth.signInWithOtp({
    email,
    options: { emailRedirectTo: `${proto}://${host}/auth/callback?next=${encodeURIComponent(next)}`, shouldCreateUser: true },
  });
  if (error) return { ok: false, message: "Could not send the login link. Please try again in a minute." };
  return { ok: true, message: `A login link is on its way to ${email}. Open it on this device to sign in.` };
}

export async function signOut() {
  if (authConfigured()) {
    const supabase = await sessionClient();
    await supabase.auth.signOut();
  }
  redirect("/");
}
