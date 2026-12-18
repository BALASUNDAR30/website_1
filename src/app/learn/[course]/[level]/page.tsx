import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, KeyRound, Lock, LogIn } from "lucide-react";
import { Container, PageHero, Placeholder } from "@/components/ui";
import { getCourse } from "@/content/courses";
import { premiumLessons } from "@/content/premium";
import { activeGrants, getUser, grantFor, isLevel } from "@/lib/auth";
import { authConfigured } from "@/lib/supabase/config";

export const metadata = { robots: { index: false, follow: false } };

export default async function LevelPage({ params }: { params: Promise<{ course: string; level: string }> }) {
  const p = await params;
  const course = getCourse(p.course);
  if (!course || !isLevel(p.level)) notFound();
  const level = p.level;
  const label = level === "intermediate" ? "Intermediate" : "Advanced";
  const outline = course[level];
  const here = `/learn/${course.slug}/${level}`;

  let body: React.ReactNode;
  if (!authConfigured()) {
    body = <Placeholder>Course access is not set up on this site yet.</Placeholder>;
  } else {
    const user = await getUser();
    const grant = user ? grantFor(await activeGrants(), course.slug, level) : null;
    if (grant) {
      const lessons = premiumLessons[course.slug]?.[level] ?? [];
      body = (
        <div>
          <p className="mb-6 rounded-xl bg-teal/10 p-4 text-sm text-teal-ink">Unlocked. Your access runs until {new Date(grant.expires_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}.</p>
          {lessons.length ? (
            <ol className="space-y-3">
              {lessons.map((l, i) => (
                <li key={l.slug}>
                  <Link href={`${here}/${l.slug}`} className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-5 hover:border-brand hover:shadow-md">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand/10 font-display font-bold text-sky">{i + 1}</span>
                    <span className="flex-1"><span className="block font-display font-bold">{l.title}</span><span className="block text-left text-sm text-muted">{l.summary}</span></span>
                    <span className="hidden items-center gap-1 text-xs text-muted sm:inline-flex"><Clock size={14} aria-hidden="true" /> {l.minutes} min</span>
                    <ArrowRight size={16} className="text-sky" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          ) : (
            <p className="rounded-2xl border border-dashed border-line bg-soft p-6 text-muted">The lessons for this level are still being written. Your access is active, and the lessons below will appear here as they are published.</p>
          )}
          <h2 className="mb-3 mt-10 text-xl">Planned topics</h2>
          <ul className="space-y-2 text-muted">{outline.map((t) => <li key={t} className="flex gap-2"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" aria-hidden="true" />{t}</li>)}</ul>
        </div>
      );
    } else {
      body = (
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <h2 className="mb-3 flex items-center gap-2 text-2xl"><Lock size={20} className="text-muted" aria-hidden="true" /> {label} is locked</h2>
            <p className="mb-5 text-muted">Outline of what this level covers:</p>
            <ul className="space-y-2 text-muted">{outline.map((t) => <li key={t} className="flex gap-2"><Lock size={14} className="mt-1.5 shrink-0" aria-hidden="true" />{t}</li>)}</ul>
          </div>
          <div className="space-y-4 rounded-2xl border border-line bg-soft p-6">
            {!user ? (
              <>
                <p className="text-left text-sm text-muted">Log in, then enter your access code to unlock this level.</p>
                <Link href={`/login?next=${encodeURIComponent(here)}`} className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-accent text-sm font-semibold text-white hover:bg-brand-dark"><LogIn size={16} aria-hidden="true" /> Log in</Link>
              </>
            ) : (
              <>
                <p className="text-left text-sm text-muted">You are logged in but do not have access to this level yet.</p>
                <Link href="/account" className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 font-accent text-sm font-semibold text-white hover:bg-brand-dark"><KeyRound size={16} aria-hidden="true" /> Enter an access code</Link>
              </>
            )}
            <p className="text-sm text-muted">No code yet? <Link href={`/contact?service=Course%20access%20request&course=${encodeURIComponent(`${course.title} (${label})`)}`} className="font-semibold text-sky hover:underline">Request access</Link>.</p>
          </div>
        </div>
      );
    }
  }

  return (
    <>
      <PageHero variant="sequence" eyebrow={`${course.title}`} title={`${label} level`} text="Locked course content." />
      <Container className="max-w-5xl py-14">{body}</Container>
    </>
  );
}
