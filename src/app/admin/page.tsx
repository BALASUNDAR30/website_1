import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { Container, PageHero, Placeholder } from "@/components/ui";
import { courses } from "@/content/courses";
import { adminState, getUser } from "@/lib/auth";
import { serviceClient } from "@/lib/supabase/admin";
import { authConfigured } from "@/lib/supabase/config";
import { createCode, revokeCode } from "./actions";

export const metadata = { title: "Admin", robots: { index: false, follow: false } };

const fmt = (iso: string | null) => (iso ? new Date(iso).toLocaleString("en-GB", { dateStyle: "medium", timeStyle: "short" }) : "-");

const nowMs = () => Date.now(); // server request time, outside render purity checks

export default async function Admin() {
  if (!authConfigured()) {
    return (<><PageHero variant="network" eyebrow="Admin" title="Admin." /><Container className="max-w-xl py-14"><Placeholder>Login is not set up yet (see the README).</Placeholder></Container></>);
  }
  const user = await getUser();
  if (!user) redirect("/login?next=/admin");
  const state = adminState(user);
  if (state === "no") notFound();
  if (state === "expired") redirect("/login?next=/admin&reauth=1");

  const db = serviceClient();
  const { data: codes } = await db.from("access_codes").select("*").order("created_at", { ascending: false }).limit(200);
  const { data: users } = await db.auth.admin.listUsers({ perPage: 1000 });
  const emailOf = new Map((users?.users ?? []).map((u) => [u.id, u.email]));
  const now = nowMs();

  return (
    <>
      <PageHero variant="network" eyebrow="Admin" title="Access codes." text="Create a code after you confirm a payment. Each code unlocks one course level for 30 days from the moment the learner enters it." />
      <Container className="max-w-6xl space-y-10 py-12">
        <form action={createCode} className="grid gap-4 rounded-2xl border border-line bg-soft p-6 md:grid-cols-[1.4fr_1fr_1.4fr_auto] md:items-end">
          <label className="block text-sm font-semibold">Course
            <select name="course" required className="mt-1.5 w-full rounded-lg border border-line bg-surface px-3 py-3 font-normal">
              {courses.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
            </select>
          </label>
          <label className="block text-sm font-semibold">Level
            <select name="level" required className="mt-1.5 w-full rounded-lg border border-line bg-surface px-3 py-3 font-normal">
              <option value="intermediate">Intermediate</option>
              <option value="advanced">Advanced</option>
              <option value="all">Both levels</option>
            </select>
          </label>
          <label className="block text-sm font-semibold">Private note (payer, UPI ref)
            <input name="note" maxLength={200} className="mt-1.5 w-full rounded-lg border border-line bg-surface px-3 py-3 font-normal" placeholder="optional" />
          </label>
          <button className="rounded-lg bg-brand px-6 py-3 font-accent text-sm font-semibold text-white hover:bg-brand-dark">Create code</button>
        </form>

        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[56rem] text-left text-sm">
            <thead className="bg-soft font-accent text-xs uppercase tracking-wider text-muted">
              <tr><th className="p-3">Code</th><th className="p-3">Course / level</th><th className="p-3">Status</th><th className="p-3">Used by</th><th className="p-3">Expires</th><th className="p-3">Note</th><th className="p-3" /></tr>
            </thead>
            <tbody>
              {(codes ?? []).map((c) => {
                const status = c.revoked ? "Revoked" : !c.redeemed_by ? "Unused" : Date.parse(c.expires_at) > now ? "Active" : "Expired";
                return (
                  <tr key={c.id} className="border-t border-line">
                    <td className="p-3 font-mono font-semibold tracking-wider">{c.code}</td>
                    <td className="p-3">{courses.find((x) => x.slug === c.course_slug)?.title ?? c.course_slug}<span className="block text-xs capitalize text-muted">{c.level}</span></td>
                    <td className="p-3"><span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${status === "Active" ? "bg-teal/15 text-teal-ink" : status === "Unused" ? "bg-brand/10 text-sky" : "bg-soft text-muted"}`}>{status}</span></td>
                    <td className="p-3">{c.redeemed_by ? emailOf.get(c.redeemed_by) ?? "unknown" : "-"}</td>
                    <td className="p-3">{fmt(c.expires_at)}</td>
                    <td className="p-3 text-muted">{c.note ?? ""}</td>
                    <td className="p-3 text-right">
                      {!c.revoked && <form action={revokeCode}><input type="hidden" name="id" value={c.id} /><button className="font-semibold text-red-600 hover:underline">Revoke</button></form>}
                    </td>
                  </tr>
                );
              })}
              {!codes?.length && <tr><td className="p-6 text-muted" colSpan={7}>No codes yet.</td></tr>}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-muted">Signed in as {user.email}. Admin sessions need a fresh email login every {process.env.ADMIN_SESSION_HOURS || 12} hours. <Link href="/account" className="font-semibold text-sky hover:underline">My account</Link></p>
      </Container>
    </>
  );
}
