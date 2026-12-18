import Link from "next/link";
import { redirect } from "next/navigation";
import { LogOut, Lock } from "lucide-react";
import { Container, PageHero } from "@/components/ui";
import { getCourse } from "@/content/courses";
import { getUser } from "@/lib/auth";
import { sessionClient } from "@/lib/supabase/server";
import { authConfigured } from "@/lib/supabase/config";
import { pageMeta } from "@/lib/meta";
import { signOut } from "@/app/login/actions";
import { RedeemForm } from "./RedeemForm";

export const metadata = { ...pageMeta("My account", "Your course access.", "/account"), robots: { index: false, follow: false } };

const fmt = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });

const nowMs = () => Date.now(); // server request time, outside render purity checks

export default async function Account() {
  if (!authConfigured()) redirect("/login?next=/account");
  const user = await getUser();
  if (!user) redirect("/login?next=/account");

  const supabase = await sessionClient();
  const { data } = await supabase.from("access_codes").select("course_slug, level, expires_at, revoked").order("expires_at", { ascending: false });
  const now = nowMs();
  const rows = (data ?? []).map((r) => ({ ...r, active: !r.revoked && !!r.expires_at && Date.parse(r.expires_at) > now }));

  return (
    <>
      <PageHero variant="network" eyebrow="Account" title="My courses." text={`Signed in as ${user.email}`} />
      <Container className="grid max-w-5xl gap-10 py-14 lg:grid-cols-[1.2fr_0.8fr]">
        <section aria-labelledby="mine">
          <h2 id="mine" className="mb-4 text-2xl">My access</h2>
          {rows.length === 0 ? (
            <p className="rounded-2xl border border-dashed border-line bg-soft p-6 text-muted">You have no unlocked courses yet. Enter an access code to unlock a level. Basic lessons are always free.</p>
          ) : (
            <ul className="space-y-3">
              {rows.map((r, i) => {
                const c = getCourse(r.course_slug);
                return (
                  <li key={i} className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-5">
                    <div>
                      <p className="font-display font-bold">{c?.title ?? r.course_slug}</p>
                      <p className="text-sm capitalize text-muted">{r.level === "all" ? "Intermediate and advanced" : r.level}</p>
                    </div>
                    {r.active ? (
                      <div className="text-right">
                        <p className="text-xs text-muted">Active until {fmt(r.expires_at!)}</p>
                        <div className="mt-1 flex gap-3 text-sm font-semibold">
                          {(r.level === "all" ? ["intermediate", "advanced"] : [r.level]).map((lv) => (
                            <Link key={lv} href={`/learn/${r.course_slug}/${lv}`} className="text-sky hover:underline">Open {lv}</Link>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <p className="flex items-center gap-1 text-sm text-muted"><Lock size={14} aria-hidden="true" /> {r.revoked ? "Revoked" : `Expired ${fmt(r.expires_at!)}`}</p>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
        <aside className="space-y-6">
          <div className="rounded-2xl border border-line bg-soft p-6">
            <h2 className="mb-1 text-xl">Have an access code?</h2>
            <p className="mb-4 text-left text-sm text-muted">After your payment is confirmed you receive a code. Enter it here; access starts now and lasts 30 days.</p>
            <RedeemForm />
          </div>
          <p className="text-sm text-muted">No code yet? <Link href="/contact?service=Course%20access%20request" className="font-semibold text-sky hover:underline">Request access</Link>.</p>
          <form action={signOut}>
            <button className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink"><LogOut size={16} aria-hidden="true" /> Log out</button>
          </form>
        </aside>
      </Container>
    </>
  );
}
