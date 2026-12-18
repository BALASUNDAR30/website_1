"use server";
import { randomInt } from "node:crypto";
import { revalidatePath } from "next/cache";
import { adminState, getUser, isLevel } from "@/lib/auth";
import { getCourse } from "@/content/courses";
import { serviceClient } from "@/lib/supabase/admin";
import { authConfigured } from "@/lib/supabase/config";

// Server actions are public endpoints, so every one re-checks that the caller is the verified admin.
async function requireAdmin() {
  if (!authConfigured()) throw new Error("Not configured");
  if (adminState(await getUser()) !== "yes") throw new Error("Not authorised");
}

const ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no 0/O/1/I
const makeCode = () => {
  const c = Array.from({ length: 12 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("");
  return `${c.slice(0, 4)}-${c.slice(4, 8)}-${c.slice(8)}`;
};

export async function createCode(fd: FormData) {
  await requireAdmin();
  const course = String(fd.get("course") ?? "");
  const level = String(fd.get("level") ?? "");
  const note = String(fd.get("note") ?? "").trim().slice(0, 200) || null;
  if (!getCourse(course) || !(isLevel(level) || level === "all")) throw new Error("Invalid course or level");
  const db = serviceClient();
  for (let attempt = 0; attempt < 5; attempt++) {
    const { error } = await db.from("access_codes").insert({ code: makeCode(), course_slug: course, level, duration_days: 30, note });
    if (!error) break;
    if (error.code !== "23505") throw new Error("Could not create the code");
  }
  revalidatePath("/admin");
}

export async function revokeCode(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id") ?? "");
  if (!/^[0-9a-f-]{36}$/i.test(id)) throw new Error("Invalid id");
  await serviceClient().from("access_codes").update({ revoked: true }).eq("id", id);
  revalidatePath("/admin");
}
